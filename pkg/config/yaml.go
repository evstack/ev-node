package config

import (
	"fmt"
	"os"
	"path/filepath"
	"reflect"
	"time"

	"github.com/goccy/go-yaml"
)

// DurationWrapper is a wrapper for time.Duration that implements encoding.TextMarshaler and encoding.TextUnmarshaler
// needed for YAML marshalling/unmarshalling especially for time.Duration
type DurationWrapper struct {
	time.Duration
}

// MarshalText implements encoding.TextMarshaler to format the duration as text
func (d DurationWrapper) MarshalText() ([]byte, error) {
	return []byte(d.String()), nil
}

// UnmarshalText implements encoding.TextUnmarshaler to parse the duration from text
func (d *DurationWrapper) UnmarshalText(text []byte) error {
	var err error
	d.Duration, err = time.ParseDuration(string(text))
	return err
}

// ErrReadYaml is the error returned when reading the evnode.yml file fails.
var ErrReadYaml = fmt.Errorf("reading %s", ConfigName)

// SaveAsYaml saves the current configuration to a YAML file.
func (c *Config) SaveAsYaml() error {
	configPath := c.ConfigPath()
	if err := os.MkdirAll(filepath.Dir(configPath), 0o750); err != nil {
		return fmt.Errorf("could not create directory %q: %w", filepath.Dir(configPath), err)
	}

	// helper function to add comments
	yamlCommentMap := yaml.CommentMap{}
	addComment := func(path string, comment string) {
		yamlCommentMap[path] = []*yaml.Comment{
			yaml.HeadComment(" " + comment), // add a space for better formatting
		}
	}

	// helper function to process struct fields recursively. It walks the
	// actual config value so that nil pointer sections (which marshal to
	// `null`) do not register comment paths for their children.
	var processFields func(v reflect.Value, prefix string)
	processFields = func(v reflect.Value, prefix string) {
		t := v.Type()
		for i := range t.NumField() {
			field := t.Field(i)
			// Skip unexported fields
			if !field.IsExported() {
				continue
			}

			yamlTag := field.Tag.Get("yaml")
			comment := field.Tag.Get("comment")

			// Skip fields without yaml tag
			if yamlTag == "" || yamlTag == "-" {
				continue
			}

			// Follow pointers so that pointer-to-struct config sections
			// (e.g. the optional instrumentation config) are traversed too.
			// A nil pointer has no children in the YAML output.
			fieldVal := v.Field(i)
			isNilPtr := false
			if fieldVal.Kind() == reflect.Pointer {
				if fieldVal.IsNil() {
					isNilPtr = true
				} else {
					fieldVal = fieldVal.Elem()
				}
			}

			// Handle embedded structs
			if field.Anonymous {
				if !isNilPtr && fieldVal.Kind() == reflect.Struct {
					processFields(fieldVal, prefix)
				}
				continue
			}

			// Get the field path
			fieldPath := yamlTag
			if prefix != "" {
				fieldPath = prefix + "." + fieldPath
			}

			// Add comment if present
			if comment != "" {
				addComment("$."+fieldPath, comment)
			}

			// Process nested structs (non-anonymous), preserving the full
			// dotted path so nested comments map to the correct YAML node.
			if !isNilPtr && fieldVal.Kind() == reflect.Struct {
				processFields(fieldVal, fieldPath)
			}
		}
	}

	// process structs fields and comments
	processFields(reflect.ValueOf(c).Elem(), "")

	data, err := yaml.MarshalWithOptions(c, yaml.WithComment(yamlCommentMap))
	if err != nil {
		return fmt.Errorf("error marshaling YAML data: %w", err)
	}

	return os.WriteFile(configPath, data, 0o600)
}
