#!/usr/bin/env sh

set -eu

docker compose up --detach --build
docker compose ps
