.DEFAULT_GOAL := start
.PHONY: help init start s S dev check build format
help:
	@echo "make/start/s/S: install, build and run; dev: development; init: dependencies; check: types, tests, format; build: production assets; format: Prettier"
init:
	node src/tools/start.ts --init
start s S:
	node src/tools/start.ts --production
dev:
	node src/tools/start.ts
check: init
	npm run check
build: init
	npm run build
format: init
	npm run format
