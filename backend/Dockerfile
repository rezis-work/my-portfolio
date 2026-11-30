# Multi-stage Rust Axum production build for Fly.io
FROM rust:1.83-slim-bookworm AS builder

WORKDIR /app
RUN apt-get update && apt-get install -y pkg-config libssl-dev ca-certificates && rm -rf /var/lib/apt/lists/*

# Cache dependency compilation first
COPY Cargo.toml ./
RUN mkdir src && echo "fn main() {}" > src/main.rs && cargo build --release && rm -rf src

# Build actual application
COPY migrations ./migrations
COPY src ./src
RUN touch src/main.rs && cargo build --release

FROM debian:bookworm-slim AS runtime
WORKDIR /app
RUN apt-get update && apt-get install -y ca-certificates libssl3 && rm -rf /var/lib/apt/lists/*

COPY --from=builder /app/target/release/rezi-portfolio-api /usr/local/bin/rezi-portfolio-api
COPY --from=builder /app/migrations ./migrations

ENV PORT=8080
ENV RUST_LOG=rezi_portfolio_api=info,tower_http=info
EXPOSE 8080

CMD ["rezi-portfolio-api"]
