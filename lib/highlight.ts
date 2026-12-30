/**
 * Docs overlay and MDX fences use the library tokenizer.
 * Load token CSS here so pages that never mount `Typography.Code` still highlight.
 */
import "@react-ui/assets/css/components/data-display/typography/code.css";
import {
  highlightDocument,
  highlightToHtml,
  registerHighlighter,
} from "@react-ui/components/data-display/typography/code/highlight";

// Kütüphanenin renklendiricisi <script> içini etiket metni sayar; bölümler ayrı ayrı boyanır.
registerHighlighter("vue", (code) =>
  code
    .split(/(?<=<script\b[^>]*>)|(?=<\/script>)/)
    .map((part) => highlightToHtml(part, "tsx"))
    .join(""),
);

export { highlightDocument, highlightToHtml, registerHighlighter };
