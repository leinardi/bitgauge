/*
 * This file is part of BitGauge.
 *
 * Copyright (c) 2026 Roberto Leinardi
 *
 * BitGauge is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * BitGauge is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with BitGauge.  If not, see <http://www.gnu.org/licenses/>.
 */
//! The crates whose types cross rust-common's public API are one package each in this workspace's
//! graph, and the ones rust-common re-exports are taken through the re-export, not declared here:
//! tokio-util and tower-service as `service_kit::tokio_util` and `service_kit::tower_service`,
//! tracing-subscriber as `tracing_setup::tracing_subscriber`. Two copies compile apart and fail at
//! the boundary with E0277 or E0308. prometheus-client is BitGauge's own: service-kit's
//! `process-metrics` is off here, so rust-common brings no copy and the declaration stands. The
//! check is `repo_meta::boundary`'s, which holds its negative controls, on
//! `cargo metadata --locked --all-features` (CI runs `cargo fetch --locked` first).

use repo_meta::boundary::{TABLE, check, check_metadata, metadata};
use repo_meta::git_pins::RUST_COMMON_URL;
use repo_meta::report;
use repo_meta::yaml::Value;

const DAEMON: &str = "bitgauge";

fn real_metadata() -> Value {
    metadata(meta::repo().root()).unwrap_or_else(|problem| panic!("{problem}"))
}

/// The one package named `name`, cloned.
fn package(metadata: &Value, name: &str) -> Value {
    let found: Vec<&Value> = metadata["packages"]
        .as_array()
        .unwrap_or_else(|| panic!("cargo metadata has no packages array"))
        .iter()
        .filter(|package| package["name"] == name)
        .collect();
    assert_eq!(found.len(), 1, "want one {name} package");
    found[0].clone()
}

#[test]
fn every_boundary_crate_is_one_package_and_none_is_declared_beside_its_reexport() {
    let problems = check(meta::repo().root(), RUST_COMMON_URL, &[]);
    assert!(problems.is_empty(), "{}", report(&problems));
}

/// The positive control: BitGauge declares prometheus-client, a re-exported crate, and the check
/// passes because service-kit's `process-metrics` is off, so rust-common's copy is not in the
/// graph. The day a consumer turns it on, the declaration is refused.
#[test]
fn the_own_prometheus_client_passes_while_service_kit_brings_none() {
    let metadata = real_metadata();
    let daemon = package(&metadata, DAEMON);
    let declares = daemon["dependencies"]
        .as_array()
        .unwrap_or_else(|| panic!("{DAEMON} has no dependencies array"))
        .iter()
        .any(|dependency| dependency["name"] == "prometheus-client");
    assert!(
        declares,
        "{DAEMON} no longer declares prometheus-client: drop this control"
    );
    let service_kit = package(&metadata, "service-kit");
    let node = metadata["resolve"]["nodes"]
        .as_array()
        .unwrap_or_else(|| panic!("cargo metadata has no resolve nodes"))
        .iter()
        .find(|node| node["id"] == service_kit["id"])
        .unwrap_or_else(|| panic!("no resolve node for service-kit"));
    let features: Vec<&str> = node["features"]
        .as_array()
        .unwrap_or_else(|| panic!("service-kit has no features array"))
        .iter()
        .filter_map(Value::as_str)
        .collect();
    assert!(!features.contains(&"process-metrics"), "{features:?}");
    let problems = check_metadata(&metadata, TABLE, RUST_COMMON_URL, &[]);
    assert!(problems.is_empty(), "{}", report(&problems));
}
