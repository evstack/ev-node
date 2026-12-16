# Generate protobuf files
[group('proto')]
proto-gen:
    @echo "--> Generating Protobuf files"
    buf generate --path="./proto/evnode" --template="buf.gen.yaml" --config="buf.yaml"
    buf generate --path="./proto/execution/evm" --template="buf.gen.evm.yaml" --config="buf.yaml"

# Lint protobuf files (requires Docker)
[group('proto')]
proto-lint:
    @echo "--> Linting Protobuf files"
    @docker run --rm -v {{ justfile_directory() }}:/workspace --workdir /workspace bufbuild/buf:latest lint --error-format=json
