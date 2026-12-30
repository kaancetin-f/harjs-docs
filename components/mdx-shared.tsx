/** Framework'ten bağımsız MDX bileşenleri: kod blokları, kartlar ve Foundations tabloları. */
import { CodeBlock } from "@/components/copy-button";
import { Preview, Cards, Card } from "@/components/preview";
import { IconGallery } from "@/components/ds/icon-gallery";
import {
  EffectTokens,
  FontTokens,
  PrimitivePalette,
  RadiusScale,
  SemanticColors,
  SpaceScale,
  StrokeScale,
  TypeStyles,
} from "@/components/ds/foundations";

export const sharedMdxComponents = {
  pre: CodeBlock,
  Preview,
  Cards,
  Card,
  PrimitivePalette,
  SemanticColors,
  SpaceScale,
  RadiusScale,
  StrokeScale,
  FontTokens,
  TypeStyles,
  EffectTokens,
  IconGallery,
};
