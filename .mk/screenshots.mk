#
# This file is part of BitGauge.
#
# Copyright (c) 2026 Roberto Leinardi
#
# BitGauge is free software: you can redistribute it and/or modify
# it under the terms of the GNU General Public License as published by
# the Free Software Foundation, either version 3 of the License, or
# (at your option) any later version.
#
# BitGauge is distributed in the hope that it will be useful,
# but WITHOUT ANY WARRANTY; without even the implied warranty of
# MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
# GNU General Public License for more details.
#
# You should have received a copy of the GNU General Public License
# along with BitGauge.  If not, see <http://www.gnu.org/licenses/>.
#

ifndef MK_LOCAL_SCREENSHOTS_INCLUDED
MK_LOCAL_SCREENSHOTS_INCLUDED := 1

# Local snippet (NOT part of make-common): the documentation site's screenshots of the web app
# (docs/index.md) and one language's screenshots, for reviewing its translation, taken by web/playwright.screenshots.config.ts from the demo build on a simulated
# link, in the light and the dark theme. Needs the Chromium of make e2e-browsers; optipng, when
# installed, then shrinks the PNGs without loss.

SCREENSHOTS_DIR ?= $(REPO_ROOT)/docs/assets/screenshots

# The recipe resolves SCREENSHOTS_DIR to one absolute path in the shell, so that a space in it
# survives and npm (which runs from web/) and optipng see the same directory.
.PHONY: docs-screenshots
docs-screenshots: $(WEB_INSTALLED) ## Regenerate the docs site's screenshots of the web app into docs/assets/screenshots
	out="$$(realpath -m -- "$(SCREENSHOTS_DIR)")" && \
	  SCREENSHOTS_DIR="$$out" npm --prefix "$(WEB_DIR)" run screenshots && \
	  if command -v optipng >/dev/null; then optipng -quiet -o2 "$$out"/*.png; \
	  else echo "optipng not installed: the PNGs are left as Chromium wrote them" >&2; fi

LOCALE_SCREENSHOTS_DIR ?= $(WEB_DIR)/test-results/locales

.PHONY: locale-screenshots
locale-screenshots: $(WEB_INSTALLED) ## Screenshot the main screens in one language (LOCALE=de) into web/test-results/locales
	$(if $(LOCALE),,$(error LOCALE is not set: make locale-screenshots LOCALE=de))
	out="$$(realpath -m -- "$(LOCALE_SCREENSHOTS_DIR)/$(LOCALE)")" && \
	  SCREENSHOTS_DIR="$$out" SCREENSHOTS_LOCALE="$(LOCALE)" npm --prefix "$(WEB_DIR)" run screenshots:locale

endif  # MK_LOCAL_SCREENSHOTS_INCLUDED
