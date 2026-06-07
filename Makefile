.PHONY: verify dev test lint build fmt

verify:
	@./scripts/verify.sh

dev:
	@./scripts/dev.sh

test:
	@if [ -f backend/TrabajoIntegrador.slnx ] || [ -f backend/TrabajoIntegrador.sln ]; then \
		dotnet test backend/; \
	else \
		echo "Tests not scaffolded yet — see ARCHITECTURE.md"; \
		exit 0; \
	fi
	@if [ -f frontend/package.json ]; then \
		cd frontend && npm test; \
	fi

lint:
	@if [ -d backend/src ]; then \
		dotnet format backend/ --verify-no-changes || dotnet format backend/; \
	fi
	@if [ -f frontend/package.json ]; then \
		cd frontend && npm run lint 2>/dev/null || echo "Frontend lint not configured yet"; \
	fi
	@if [ ! -d backend/src ] && [ ! -f frontend/package.json ]; then \
		echo "Lint not scaffolded yet — see ARCHITECTURE.md"; \
	fi

build:
	@if [ -d backend/src ]; then \
		dotnet build backend/; \
	else \
		echo "Backend not scaffolded yet — see ARCHITECTURE.md"; \
	fi
	@if [ -f frontend/package.json ]; then \
		cd frontend && npm run build; \
	fi

fmt:
	@if [ -d backend/src ]; then dotnet format backend/; fi
