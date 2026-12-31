import { Card, Stack, Text } from "@sanity/ui";
import type { StringInputProps } from "sanity";
import { Markdown } from "../../src/components/Markdown";

export function MarkdownInput(props: StringInputProps) {
  return (
    <Stack space={3 as never}>
      {props.renderDefault(props)}
      {props.value && (
        <Card border radius={2} padding={4 as never} scheme="light">
          <Stack space={4 as never}>
            <Text size={1} muted>Preview</Text>
            <Markdown>{props.value}</Markdown>
          </Stack>
        </Card>
      )}
    </Stack>
  );
}
