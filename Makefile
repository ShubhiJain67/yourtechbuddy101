# Usage:  make ship m="what you changed"
# Builds once to check nothing is broken, commits everything, pushes to GitHub. GitHub Actions then builds the site
# again and publishes it on yourtechbuddy101.com (~1–2 min; progress in the repo's Actions tab).

.PHONY: ship status build dev test api-deploy api-schema api-logs

ship:
ifndef m
	$(error Add a message:  make ship m="what you changed")
endif
	node tools/build.mjs
	git add -A
	git diff --cached --quiet && echo "Nothing to ship." || git commit -m "$(m)"
	git fetch origin main
	git rebase origin/main
	git push origin main
	@echo ""
	@echo "🚀 Shipped. Live on https://yourtechbuddy101.com in 1–2 minutes (watch it in the repo's Actions tab)."

status:
	@git status -sb

# Build the published site into _site/ (topic pages, sitemap, split data, versioned files)
build:
	node tools/build.mjs

# Build, then preview the site exactly as it will be published at http://localhost:8000 (Ctrl+C to stop).
# After editing a file, run make dev again (the build takes under a second).
dev: build
	@echo "Open http://localhost:8000  (Ctrl+C to stop)"
	@python3 -m http.server 8000 --directory _site

# Run the API tests (plain Node, no installs; never touches the live API)
test:
	node --test api/test/*.test.mjs

# ---- Backend (Cloudflare Worker + D1) ----
# Deploy API changes in api/src/index.js
api-deploy:
	cd api && npx wrangler deploy

# Create/upgrade database tables (safe to re-run)
api-schema:
	cd api && npx wrangler d1 execute yourtechbuddy --remote --file=schema.sql

# Live API logs (Ctrl+C to stop)
api-logs:
	cd api && npx wrangler tail
