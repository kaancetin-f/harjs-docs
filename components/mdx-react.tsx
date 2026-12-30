/**
 * React sayfalarının MDX bileşenleri. Demo exports live in `components/demos/react/`
 * and are registered here so MDX can render `<ButtonBasic />` etc.
 * Do not put live example source in MDX files.
 */
import { Example } from "@/components/example";
import { sharedMdxComponents } from "@/components/mdx-shared";
import { ButtonBasic } from '@/components/demos/react/form/button/basic';
import { ButtonVariants } from '@/components/demos/react/form/button/variants';
import { ButtonSizes } from '@/components/demos/react/form/button/sizes';
import { ButtonRadius } from '@/components/demos/react/form/button/radius';
import { ButtonShapes } from '@/components/demos/react/form/button/shapes';
import { ButtonIcons } from '@/components/demos/react/form/button/icons';
import { ButtonFullWidth } from '@/components/demos/react/form/button/full-width';
import { ButtonAlign } from '@/components/demos/react/form/button/align';
import { ButtonDisabled } from '@/components/demos/react/form/button/disabled';
import { ButtonLoading, ButtonLoadingSpinner } from '@/components/demos/react/form/button/loading';
import { ButtonPosition } from '@/components/demos/react/form/button/position';
import { ButtonActionBasic } from '@/components/demos/react/form/button/action/basic';
import { ButtonSplitBasic } from '@/components/demos/react/form/button/split/basic';
import { ButtonGroupBasic } from '@/components/demos/react/form/button/group/basic';
import { ButtonGroupVariants } from '@/components/demos/react/form/button/group/variants';
import { CheckboxBasic } from '@/components/demos/react/form/checkbox/basic';
import { CheckboxSizes } from '@/components/demos/react/form/checkbox/sizes';
import { CheckboxDisabled } from '@/components/demos/react/form/checkbox/disabled';
import { CheckboxValidation, CheckboxValidationGroup } from '@/components/demos/react/form/checkbox/validation';
import { CheckboxCardBasic } from '@/components/demos/react/form/checkbox/card/basic';
import { CheckboxCardOrientation } from '@/components/demos/react/form/checkbox/card/orientation';
import { CheckboxCardVariants } from '@/components/demos/react/form/checkbox/card/variants';
import { CheckboxCardIcons } from '@/components/demos/react/form/checkbox/card/icons';
import { CheckboxGroupBasic } from '@/components/demos/react/form/checkbox/group/basic';
import { CheckboxGroupOrientation } from '@/components/demos/react/form/checkbox/group/orientation';
import { CheckboxGroupCards } from '@/components/demos/react/form/checkbox/group/cards';
import { InputBasic, InputFloating, InputPassword, InputTextarea } from '@/components/demos/react/form/input/basic';
import { InputSizes } from '@/components/demos/react/form/input/sizes';
import { InputValidation } from '@/components/demos/react/form/input/validation';
import { InputIcons } from '@/components/demos/react/form/input/icons';
import { InputAddons } from '@/components/demos/react/form/input/addons';
import { InputAddonButton } from '@/components/demos/react/form/input/addon-button';
import { InputAddonSelect } from '@/components/demos/react/form/input/addon-select';
import { InputPin } from '@/components/demos/react/form/input/pin';
import { InputDecimal } from '@/components/demos/react/form/input/decimal';
import { InputFormattedDecimal } from '@/components/demos/react/form/input/formatted-decimal';
import { InputPhone } from '@/components/demos/react/form/input/phone';
import { InputTags } from '@/components/demos/react/form/input/tags';
import { InputTagsLimit } from '@/components/demos/react/form/input/tags-limit';
import { InputTagsValidate } from '@/components/demos/react/form/input/tags-validate';
import { InputTagsBlur } from '@/components/demos/react/form/input/tags-blur';
import { InputDisabled } from '@/components/demos/react/form/input/disabled';
import { RadioBasic } from '@/components/demos/react/form/radio/basic';
import { RadioSizes } from '@/components/demos/react/form/radio/sizes';
import { RadioDisabled } from '@/components/demos/react/form/radio/disabled';
import { RadioValidation, RadioValidationGroup } from '@/components/demos/react/form/radio/validation';
import { RadioCardBasic } from '@/components/demos/react/form/radio/card/basic';
import { RadioCardOrientation } from '@/components/demos/react/form/radio/card/orientation';
import { RadioCardVariants } from '@/components/demos/react/form/radio/card/variants';
import { RadioCardIcons } from '@/components/demos/react/form/radio/card/icons';
import { RadioGroupBasic } from '@/components/demos/react/form/radio/group/basic';
import { RadioGroupOrientation } from '@/components/demos/react/form/radio/group/orientation';
import { RadioGroupCards } from '@/components/demos/react/form/radio/group/cards';
import { RatingBasic } from '@/components/demos/react/form/rating/basic';
import { RatingSizes } from '@/components/demos/react/form/rating/sizes';
import { RatingControlled } from '@/components/demos/react/form/rating/controlled';
import { RatingHover } from '@/components/demos/react/form/rating/hover';
import { RatingHalf } from '@/components/demos/react/form/rating/half';
import { RatingReadOnly } from '@/components/demos/react/form/rating/read-only';
import { RatingCount } from '@/components/demos/react/form/rating/count';
import { RatingClear } from '@/components/demos/react/form/rating/clear';
import { RatingIcon } from '@/components/demos/react/form/rating/icon';
import { RatingEmoji } from '@/components/demos/react/form/rating/emoji';
import { RatingColors } from '@/components/demos/react/form/rating/colors';
import { RatingLabel } from '@/components/demos/react/form/rating/label';
import { RatingDisabled } from '@/components/demos/react/form/rating/disabled';
import { RatingForm } from '@/components/demos/react/form/rating/form';
import { RatingTestimonial } from '@/components/demos/react/form/rating/testimonial';
import { SelectBasic, SelectFloating } from '@/components/demos/react/form/select/basic';
import { SelectSizes } from '@/components/demos/react/form/select/sizes';
import { SelectMultiple } from '@/components/demos/react/form/select/multiple';
import { SelectSelectionCount } from '@/components/demos/react/form/select/selection-count';
import { SelectDisabled } from '@/components/demos/react/form/select/disabled';
import { SelectValidation } from '@/components/demos/react/form/select/validation';
import { SliderBasic } from '@/components/demos/react/form/slider/basic';
import { SliderSizes } from '@/components/demos/react/form/slider/sizes';
import { SliderVariants } from '@/components/demos/react/form/slider/variants';
import { SliderColors } from '@/components/demos/react/form/slider/colors';
import { SliderValue } from '@/components/demos/react/form/slider/value';
import { SliderRange } from '@/components/demos/react/form/slider/range';
import { SliderMinSteps } from '@/components/demos/react/form/slider/min-steps';
import { SliderCollisions } from '@/components/demos/react/form/slider/collision';
import { SliderThumbIcon } from '@/components/demos/react/form/slider/thumb-icon';
import { SliderControlled } from '@/components/demos/react/form/slider/controlled';
import { SliderChangeEnd } from '@/components/demos/react/form/slider/change-end';
import { SliderDisabled } from '@/components/demos/react/form/slider/disabled';
import { SliderValidation } from '@/components/demos/react/form/slider/validation';
import { SliderSteps } from '@/components/demos/react/form/slider/steps';
import { SliderAlignment } from '@/components/demos/react/form/slider/alignment';
import { SliderOrigins } from '@/components/demos/react/form/slider/origin';
import { SliderMarks } from '@/components/demos/react/form/slider/marks';
import { SliderMarkLabels } from '@/components/demos/react/form/slider/mark-labels';
import { SliderVertical } from '@/components/demos/react/form/slider/vertical';
import { SliderTooltip } from '@/components/demos/react/form/slider/tooltip';
import { SliderForm } from '@/components/demos/react/form/slider/form';
import { SwitchBasic } from '@/components/demos/react/form/switch/basic';
import { SwitchDisabled } from '@/components/demos/react/form/switch/disabled';
import { SwitchLabel } from '@/components/demos/react/form/switch/label';
import { SwitchIcons } from '@/components/demos/react/form/switch/icons';
import { SwitchValidation } from '@/components/demos/react/form/switch/validation';
import { DatePickerBasic } from '@/components/demos/react/form/date-picker/basic';
import { DatePickerRange } from '@/components/demos/react/form/date-picker/range';
import { DatePickerTime } from '@/components/demos/react/form/date-picker/time';
import { DatePickerClockOnly } from '@/components/demos/react/form/date-picker/clock-only';
import { DatePickerMin } from '@/components/demos/react/form/date-picker/min';
import { DatePickerDisabled } from '@/components/demos/react/form/date-picker/disabled';
import { DatePickerValidation } from '@/components/demos/react/form/date-picker/validation';
import { TextEditorBasic } from '@/components/demos/react/form/text-editor/basic';
import { TextEditorToolbar } from '@/components/demos/react/form/text-editor/toolbar';
import { TextEditorFormatting } from '@/components/demos/react/form/text-editor/formatting';
import { TextEditorCounter } from '@/components/demos/react/form/text-editor/counter';
import { TextEditorMentions } from '@/components/demos/react/form/text-editor/mentions';
import { UploadBasic } from '@/components/demos/react/form/upload/basic';
import { UploadFiles } from '@/components/demos/react/form/upload/files';
import { UploadGrid } from '@/components/demos/react/form/upload/grid';
import { UploadDirection } from '@/components/demos/react/form/upload/direction';
import { UploadDropzone } from '@/components/demos/react/form/upload/dropzone';
import { UploadDropzoneFiles } from '@/components/demos/react/form/upload/dropzone-files';
import { UploadAllowedTypes } from '@/components/demos/react/form/upload/allowed-types';
import { UploadMaxSize } from '@/components/demos/react/form/upload/max-size';
import { UploadProgress } from '@/components/demos/react/form/upload/progress';
import { UploadSizes } from '@/components/demos/react/form/upload/sizes';
import { UploadDisabled } from '@/components/demos/react/form/upload/disabled';
import { UploadValidation } from '@/components/demos/react/form/upload/validation';
import { BadgeBasic } from '@/components/demos/react/data-display/badge/basic';
import { BadgeOverflow } from '@/components/demos/react/data-display/badge/overflow';
import { BadgeDot } from '@/components/demos/react/data-display/badge/dot';
import { BadgeStatus } from '@/components/demos/react/data-display/badge/status';
import { BadgeStandalone } from '@/components/demos/react/data-display/badge/standalone';
import { BadgeOffset } from '@/components/demos/react/data-display/badge/offset';
import { BadgeSizes } from '@/components/demos/react/data-display/badge/sizes';
import { BadgeDynamic } from '@/components/demos/react/data-display/badge/dynamic';
import { BadgeClickable } from '@/components/demos/react/data-display/badge/clickable';
import { BadgeRibbon } from '@/components/demos/react/data-display/badge/ribbon';
import { BadgeColors } from '@/components/demos/react/data-display/badge/colors';
import { BadgeIcons } from '@/components/demos/react/data-display/badge/icons';
import { ChipBasic } from '@/components/demos/react/data-display/chip/basic';
import { ChipColors } from '@/components/demos/react/data-display/chip/colors';
import { ChipSizes } from '@/components/demos/react/data-display/chip/sizes';
import { ChipRadius } from '@/components/demos/react/data-display/chip/radius';
import { ChipImage } from '@/components/demos/react/data-display/chip/image';
import { ChipIcons } from '@/components/demos/react/data-display/chip/icons';
import { ChipDelete } from '@/components/demos/react/data-display/chip/delete';
import { ChipStatus } from '@/components/demos/react/data-display/chip/status';
import { ChipFilters } from '@/components/demos/react/data-display/chip/filters';
import { CardBasic } from '@/components/demos/react/data-display/card/basic';
import { CardVariants } from '@/components/demos/react/data-display/card/variants';
import { CardColors } from '@/components/demos/react/data-display/card/colors';
import { CardStatus } from '@/components/demos/react/data-display/card/status';
import { CardActions } from '@/components/demos/react/data-display/card/actions';
import { CardMetrics } from '@/components/demos/react/data-display/card/metrics';
import { CardTeam } from '@/components/demos/react/data-display/card/team';
import { CardPricing } from '@/components/demos/react/data-display/card/pricing';
import { CardActivity } from '@/components/demos/react/data-display/card/activity';
import { CardImage } from '@/components/demos/react/data-display/card/image';
import { CardForm } from '@/components/demos/react/data-display/card/form';
import { PaperBasic } from '@/components/demos/react/data-display/paper/basic';
import { PaperActions } from '@/components/demos/react/data-display/paper/actions';
import { PaperElevation } from '@/components/demos/react/data-display/paper/elevation';
import { DividerBasic } from '@/components/demos/react/data-display/divider/basic';
import { DividerLabel } from '@/components/demos/react/data-display/divider/label';
import { DividerVertical } from '@/components/demos/react/data-display/divider/vertical';
import { DividerVariants } from '@/components/demos/react/data-display/divider/variants';
import { TypographyBasic } from '@/components/demos/react/data-display/typography/basic';
import { TypographyTitle } from '@/components/demos/react/data-display/typography/title';
import { TypographyTitleFontWeight } from '@/components/demos/react/data-display/typography/title-font-weight';
import { TypographyParagraph } from '@/components/demos/react/data-display/typography/paragraph';
import { TypographyParagraphFontWeight } from '@/components/demos/react/data-display/typography/paragraph-font-weight';
import { TypographyBlockquote } from '@/components/demos/react/data-display/typography/blockquote';
import { TypographyBlockquoteColors } from '@/components/demos/react/data-display/typography/blockquote-colors';
import { TypographyBlockquoteSizes } from '@/components/demos/react/data-display/typography/blockquote-sizes';
import { TypographyKbd } from '@/components/demos/react/data-display/typography/kbd';
import { TypographyKbdColors } from '@/components/demos/react/data-display/typography/kbd-colors';
import { TypographyKbdSizes } from '@/components/demos/react/data-display/typography/kbd-sizes';
import { TypographyCode } from '@/components/demos/react/data-display/typography/code';
import { AvatarBasic } from '@/components/demos/react/data-display/avatar/basic';
import { AvatarSizes } from '@/components/demos/react/data-display/avatar/sizes';
import { AvatarStatus } from '@/components/demos/react/data-display/avatar/status';
import { AvatarGroupDemo } from '@/components/demos/react/data-display/avatar/group';
import { AccordionBasic } from '@/components/demos/react/data-display/accordion/basic';
import { AccordionIndicators } from '@/components/demos/react/data-display/accordion/indicators';
import { AccordionMultiple } from '@/components/demos/react/data-display/accordion/multiple';
import { EmptyStateBasic } from '@/components/demos/react/data-display/empty-state/basic';
import { EmptyStateSearch } from '@/components/demos/react/data-display/empty-state/search';
import { SkeletonBasic } from '@/components/demos/react/feedback/skeleton/basic';
import { SkeletonComposition } from '@/components/demos/react/feedback/skeleton/composition';
import { SearchFieldBasic } from '@/components/demos/react/form/search-field/basic';
import { SearchFieldSizes } from '@/components/demos/react/form/search-field/sizes';
import { SearchFieldShortcut } from '@/components/demos/react/form/search-field/shortcut';
import { SearchFieldDisabled } from '@/components/demos/react/form/search-field/disabled';
import { SegmentedControlBasic } from '@/components/demos/react/form/segmented-control/basic';
import { SegmentedControlIcons } from '@/components/demos/react/form/segmented-control/icons';
import { SegmentedControlSizes } from '@/components/demos/react/form/segmented-control/sizes';
import { TabsBasic } from '@/components/demos/react/data-display/tabs/basic';
import { TabsClosable } from '@/components/demos/react/data-display/tabs/closable';
import { TabsIcons } from '@/components/demos/react/data-display/tabs/icons';
import { TabsVariants } from '@/components/demos/react/data-display/tabs/variants';
import { TabsVertical } from '@/components/demos/react/data-display/tabs/vertical';
import { TabsDisabled } from '@/components/demos/react/data-display/tabs/disabled';
import { TabsResponsive } from '@/components/demos/react/data-display/tabs/responsive';
import { TimelineBasic } from '@/components/demos/react/data-display/timeline/basic';
import { TimelineSizes } from '@/components/demos/react/data-display/timeline/sizes';
import { TimelineVariants } from '@/components/demos/react/data-display/timeline/variants';
import { TimelineColors } from '@/components/demos/react/data-display/timeline/colors';
import { TimelineRadius } from '@/components/demos/react/data-display/timeline/radius';
import { TimelineOpposite } from '@/components/demos/react/data-display/timeline/opposite';
import { TimelineSide } from '@/components/demos/react/data-display/timeline/side';
import { TimelineAlternate } from '@/components/demos/react/data-display/timeline/alternate';
import { TimelineItemSide } from '@/components/demos/react/data-display/timeline/item-side';
import { TimelineConnector } from '@/components/demos/react/data-display/timeline/connector';
import { TimelineLastConnector } from '@/components/demos/react/data-display/timeline/last-connector';
import { TimelineComposition } from '@/components/demos/react/data-display/timeline/composition';
import { TourBasic } from '@/components/demos/react/data-display/tour/basic';
import { TourOnce } from '@/components/demos/react/data-display/tour/once';
import { TourMissing } from '@/components/demos/react/data-display/tour/missing';
import { TourScroll } from '@/components/demos/react/data-display/tour/scroll';
import { TransferListBasic } from '@/components/demos/react/data-display/transfer-list/basic';
import { TransferListTransferMode } from '@/components/demos/react/data-display/transfer-list/transfer-mode';
import { TransferListRender } from '@/components/demos/react/data-display/transfer-list/render';
import { TransferListActions } from '@/components/demos/react/data-display/transfer-list/actions';
import { TransferListIcons } from '@/components/demos/react/data-display/transfer-list/icons';
import { TransferListVisibility } from '@/components/demos/react/data-display/transfer-list/visibility';
import { TransferListDisabled } from '@/components/demos/react/data-display/transfer-list/disabled';
import { TransferListTexts } from '@/components/demos/react/data-display/transfer-list/texts';
import { TreeViewBasic } from '@/components/demos/react/data-display/tree-view/basic';
import { TreeViewSizes } from '@/components/demos/react/data-display/tree-view/sizes';
import { TreeViewVariants } from '@/components/demos/react/data-display/tree-view/variants';
import { TreeViewColors } from '@/components/demos/react/data-display/tree-view/colors';
import { TreeViewDisabled } from '@/components/demos/react/data-display/tree-view/disabled';
import { TreeViewControlled } from '@/components/demos/react/data-display/tree-view/controlled';
import { TreeViewExpandOn } from '@/components/demos/react/data-display/tree-view/expand-on';
import { TreeViewIcons } from '@/components/demos/react/data-display/tree-view/icons';
import { TreeViewIndent } from '@/components/demos/react/data-display/tree-view/indent';
import { TreeViewAsync } from '@/components/demos/react/data-display/tree-view/async';
import { TreeViewSearch } from '@/components/demos/react/data-display/tree-view/search';
import { TreeViewExpandAll } from '@/components/demos/react/data-display/tree-view/expand-all';
import { TreeViewLinks } from '@/components/demos/react/data-display/tree-view/links';
import { TreeViewMultiple } from '@/components/demos/react/data-display/tree-view/multiple';
import { TreeViewCheckbox } from '@/components/demos/react/data-display/tree-view/checkbox';
import { TreeViewMutation } from '@/components/demos/react/data-display/tree-view/mutation';
import { AlertBasic } from '@/components/demos/react/feedback/alert/basic';
import { AlertStatus } from '@/components/demos/react/feedback/alert/status';
import { AlertHeading } from '@/components/demos/react/feedback/alert/heading';
import { AlertVariants } from '@/components/demos/react/feedback/alert/variants';
import { AlertEmphasize } from '@/components/demos/react/feedback/alert/emphasize';
import { AlertLists } from '@/components/demos/react/feedback/alert/lists';
import { AlertChildren } from '@/components/demos/react/feedback/alert/children';
import { AlertRadius } from '@/components/demos/react/feedback/alert/radius';
import { AlertIcons } from '@/components/demos/react/feedback/alert/icons';
import { AlertBar } from '@/components/demos/react/feedback/alert/bar';
import { DrawerBasic } from '@/components/demos/react/feedback/drawer/basic';
import { DrawerSize } from '@/components/demos/react/feedback/drawer/size';
import { DrawerTabs } from '@/components/demos/react/feedback/drawer/tabs';
import { DrawerFreeContent } from '@/components/demos/react/feedback/drawer/free-content';
import { DrawerClose } from '@/components/demos/react/feedback/drawer/close';
import { DrawerRadius } from '@/components/demos/react/feedback/drawer/radius';
import { DrawerPlacement } from '@/components/demos/react/feedback/drawer/placement';
import { ModalBasic } from '@/components/demos/react/feedback/modal/basic';
import { ModalSize } from '@/components/demos/react/feedback/modal/size';
import { ModalFooter } from '@/components/demos/react/feedback/modal/footer';
import { ModalClose } from '@/components/demos/react/feedback/modal/close';
import { ModalClosePopover } from '@/components/demos/react/feedback/modal/close-popover';
import { PopoverBasic } from '@/components/demos/react/feedback/popover/basic';
import { PopoverTitle } from '@/components/demos/react/feedback/popover/title';
import { PopoverContent } from '@/components/demos/react/feedback/popover/content';
import { PopoverConfirmation } from '@/components/demos/react/feedback/popover/confirmation';
import { PopoverFullWidth } from '@/components/demos/react/feedback/popover/full-width';
import { PopoverLongContent } from '@/components/demos/react/feedback/popover/long-content';
import { PopoverKeyboard } from '@/components/demos/react/feedback/popover/keyboard';
import { PopoverResponsive } from '@/components/demos/react/feedback/popover/responsive';
import { PopoverDelete } from '@/components/demos/react/feedback/popover/delete';
import { PopupConfirmBasic } from '@/components/demos/react/feedback/popup-confirm/basic';
import { PopupConfirmStatus } from '@/components/demos/react/feedback/popup-confirm/status';
import { PopupConfirmDelete } from '@/components/demos/react/feedback/popup-confirm/delete';
import { PopupConfirmCustomButtons } from '@/components/demos/react/feedback/popup-confirm/custom-buttons';
import { PopupConfirmResult } from '@/components/demos/react/feedback/popup-confirm/result';
import { PopupConfirmLongMessage } from '@/components/demos/react/feedback/popup-confirm/long-message';
import { PopupConfirmHook } from '@/components/demos/react/feedback/popup-confirm/hook';
import { NotificationBasic } from '@/components/demos/react/feedback/notification/basic';
import { NotificationStatus } from '@/components/demos/react/feedback/notification/status';
import { NotificationDirection } from '@/components/demos/react/feedback/notification/direction';
import { NotificationDuration } from '@/components/demos/react/feedback/notification/duration';
import { NotificationStack } from '@/components/demos/react/feedback/notification/stack';
import { NotificationPromise } from '@/components/demos/react/feedback/notification/promise';
import { NotificationHook } from '@/components/demos/react/feedback/notification/hook';
import { SpinnerBasic } from '@/components/demos/react/feedback/spinner/basic';
import { ToggleTipBasic } from '@/components/demos/react/feedback/toggle-tip/basic';
import { ToggleTipTrigger } from '@/components/demos/react/feedback/toggle-tip/trigger';
import { ToggleTipSizes } from '@/components/demos/react/feedback/toggle-tip/sizes';
import { ToggleTipDirections } from '@/components/demos/react/feedback/toggle-tip/directions';
import { ToggleTipArrow } from '@/components/demos/react/feedback/toggle-tip/arrow';
import { ToggleTipGap } from '@/components/demos/react/feedback/toggle-tip/gap';
import { ToggleTipRichContent } from '@/components/demos/react/feedback/toggle-tip/rich-content';
import { ToggleTipControlled } from '@/components/demos/react/feedback/toggle-tip/controlled';
import { ToggleTipCloseOnEscape } from '@/components/demos/react/feedback/toggle-tip/close-on-escape';
import { ToggleTipCloseOnOutside } from '@/components/demos/react/feedback/toggle-tip/close-on-outside';
import { ToggleTipFocus } from '@/components/demos/react/feedback/toggle-tip/focus';
import { ToggleTipIcon } from '@/components/demos/react/feedback/toggle-tip/icon';
import { ToggleTipForm } from '@/components/demos/react/feedback/toggle-tip/form';
import { ToggleTipModal } from '@/components/demos/react/feedback/toggle-tip/modal';
import { TooltipBasic } from '@/components/demos/react/feedback/tooltip/basic';
import { TooltipDirections } from '@/components/demos/react/feedback/tooltip/directions';
import { TooltipLongText, TooltipMultiple } from '@/components/demos/react/feedback/tooltip/content';
import {
  TooltipButton,
  TooltipIcon,
  TooltipForm,
  TooltipRealWorld,
} from '@/components/demos/react/feedback/tooltip/examples';
import { TooltipKeyboard } from '@/components/demos/react/feedback/tooltip/keyboard';
import { TooltipResponsive } from '@/components/demos/react/feedback/tooltip/responsive';
import { BreadcrumbBasic, BreadcrumbCurrent } from '@/components/demos/react/navigation/breadcrumb/basic';
import { BreadcrumbSeparator } from '@/components/demos/react/navigation/breadcrumb/separator';
import {
  BreadcrumbIcon,
  BreadcrumbClickable,
  BreadcrumbAction,
  BreadcrumbCustom,
  BreadcrumbMenu,
  BreadcrumbRealWorld,
} from '@/components/demos/react/navigation/breadcrumb/examples';
import { BreadcrumbLong, BreadcrumbResponsive } from '@/components/demos/react/navigation/breadcrumb/overflow';
import { MenuBasic } from '@/components/demos/react/navigation/menu/basic';
import { MenuVariants } from '@/components/demos/react/navigation/menu/variants';
import { MenuNested } from '@/components/demos/react/navigation/menu/nested';
import { MenuSelected } from '@/components/demos/react/navigation/menu/selected';
import { MenuLocked } from '@/components/demos/react/navigation/menu/locked';
import { MenuRealWorld, MenuKeyboard } from '@/components/demos/react/navigation/menu/examples';
import { PaginationBasic } from '@/components/demos/react/navigation/pagination/basic';
import {
  PaginationPageSize,
  PaginationCurrent,
  PaginationMany,
  PaginationLarge,
  PaginationEmpty,
  PaginationSingle,
  PaginationResponsive,
  PaginationTotal,
  PaginationQuickJump,
  PaginationLoading,
} from '@/components/demos/react/navigation/pagination/examples';
import { PaginationPlayground } from '@/components/demos/react/navigation/pagination/playground';
import { PaginationKeyboard } from '@/components/demos/react/navigation/pagination/keyboard';
import { StepsBasic } from '@/components/demos/react/navigation/steps/basic';
import { StepsValidation } from '@/components/demos/react/navigation/steps/validation';
import { StepsAutomatic } from '@/components/demos/react/navigation/steps/automatic';
import { StepsLocale } from '@/components/demos/react/navigation/steps/locale';
import { StepsThemeHorizontal, StepsThemeVertical } from '@/components/demos/react/navigation/steps/theme';
import { StepsIconsHorizontal, StepsIconsVertical } from '@/components/demos/react/navigation/steps/icons';
import { StepsKeyboard, StepsResponsive, StepsVertical } from '@/components/demos/react/navigation/steps/examples';
import { WizardBasic } from '@/components/demos/react/navigation/wizard/basic';
import { WizardValidation } from '@/components/demos/react/navigation/wizard/validation';
import { WizardDrawer } from '@/components/demos/react/navigation/wizard/drawer';
import { WizardLocale, WizardEmpty } from '@/components/demos/react/navigation/wizard/locale';
import { WizardKeyboard } from '@/components/demos/react/navigation/wizard/keyboard';
import { SpinnerSizes } from '@/components/demos/react/feedback/spinner/sizes';
import { SpinnerStatus } from '@/components/demos/react/feedback/spinner/status';
import { SpinnerLabel } from '@/components/demos/react/feedback/spinner/label';
import { LoadingBasic } from '@/components/demos/react/feedback/loading/basic';
import { LoadingHook } from '@/components/demos/react/feedback/loading/hook';
import { LoadingAsync } from '@/components/demos/react/feedback/loading/async';
import { ProgressBasic } from '@/components/demos/react/feedback/progress/basic';
import {
  ProgressZero,
  ProgressComplete,
  ProgressValues,
  ProgressEdge,
} from '@/components/demos/react/feedback/progress/values';
import { ProgressStatus } from '@/components/demos/react/feedback/progress/status';
import { ProgressColors } from '@/components/demos/react/feedback/progress/explicit';
import { ProgressVisibleValue } from '@/components/demos/react/feedback/progress/visible-value';
import { ProgressReverse } from '@/components/demos/react/feedback/progress/reverse';
import { ProgressUpload } from '@/components/demos/react/feedback/progress/upload';
import { ProgressSizes } from '@/components/demos/react/feedback/progress/sizes';
import {
  ProgressCircle,
  ProgressCircleSizes,
  ProgressCircleColors,
} from '@/components/demos/react/feedback/progress/circle';
import { GridBasic } from '@/components/demos/react/layout/grid-system/basic';
import { GridFlex } from '@/components/demos/react/layout/grid-system/flex';
import { CssGrid } from '@/components/demos/react/layout/grid-system/grid';
import { GridColSpan } from '@/components/demos/react/layout/grid-system/col-span';
import { GridRowSpan } from '@/components/demos/react/layout/grid-system/row-span';
import { GridColumns } from '@/components/demos/react/layout/grid-system/columns';
import { GridBox } from '@/components/demos/react/layout/grid-system/box';
import { DnDBasic } from '@/components/demos/react/data-display/dnd/basic';
import { DnDHandle } from '@/components/demos/react/data-display/dnd/handle';
import { DnDDisabled } from '@/components/demos/react/data-display/dnd/disabled';
import { DnDColors } from '@/components/demos/react/data-display/dnd/colors';
import { DiagramBasic } from '@/components/demos/react/data-display/diagram/basic';
import { DiagramReadOnly } from '@/components/demos/react/data-display/diagram/read-only';
import { DiagramConnect } from '@/components/demos/react/data-display/diagram/connect';
import { DiagramDisconnect } from '@/components/demos/react/data-display/diagram/disconnect';
import { DiagramWithDnD } from '@/components/demos/react/data-display/diagram/with-dnd';
import { TableBasic } from '@/components/demos/react/data-display/table/basic';
import { TableSearchable } from '@/components/demos/react/data-display/table/searchable';
import { TableFilters } from '@/components/demos/react/data-display/table/filters';
import { TableSorting } from '@/components/demos/react/data-display/table/sorting';
import { TablePagination } from '@/components/demos/react/data-display/table/pagination';
import { TableSelections } from '@/components/demos/react/data-display/table/selections';
import { TableRender } from '@/components/demos/react/data-display/table/render';
import { TableEditable } from '@/components/demos/react/data-display/table/editable';
import { TableDnd } from '@/components/demos/react/data-display/table/dnd';
import { TableGroups } from '@/components/demos/react/data-display/table/groups';
import { TableSticky } from '@/components/demos/react/data-display/table/sticky';
import { TableColumns } from '@/components/demos/react/data-display/table/columns';
import { TableActions } from '@/components/demos/react/data-display/table/actions';
import { TableNested } from '@/components/demos/react/data-display/table/nested';
import { TableSubrows } from '@/components/demos/react/data-display/table/subrows';
import { TableSubrowsAutoOpen } from '@/components/demos/react/data-display/table/subrows-auto-open';
import { TableRowTone } from '@/components/demos/react/data-display/table/row-tone';
import { TableRowClick } from '@/components/demos/react/data-display/table/row-click';
import { TableServer } from '@/components/demos/react/data-display/table/server';
import { CalendarBasic } from '@/components/demos/react/data-display/calendar/basic';
import { CalendarOverlapping } from '@/components/demos/react/data-display/calendar/overlapping';
import { CalendarLocale } from '@/components/demos/react/data-display/calendar/locale';
import { KanbanBoardBasic } from '@/components/demos/react/data-display/kanban-board/basic';
import { KanbanBoardFilters } from '@/components/demos/react/data-display/kanban-board/filter';
import { KanbanBoardLoading } from '@/components/demos/react/data-display/kanban-board/loading';
import { KanbanBoardLazyLoad } from '@/components/demos/react/data-display/kanban-board/lazy-load';
import { GanttBasic } from '@/components/demos/react/charts/gantt/basic';
import { GanttProductionPlanning } from '@/components/demos/react/charts/gantt/production-planning';
import { GanttResourcePlanning } from '@/components/demos/react/charts/gantt/resource-planning';
import { GanttDependencies } from '@/components/demos/react/charts/gantt/dependencies';
import { GanttPlannedVsActual } from '@/components/demos/react/charts/gantt/planned-vs-actual';
import { GanttLargeDataset } from '@/components/demos/react/charts/gantt/large-dataset';
import { PieBasic } from '@/components/demos/react/charts/pie/basic';
import { PieSize } from '@/components/demos/react/charts/pie/size';
import { LayoutBasic } from '@/components/demos/react/layout/layout/basic';
import { LayoutStructureTop, LayoutStructureHeaderSider, LayoutStructureHeaderSiderRight, LayoutStructureSide } from '@/components/demos/react/layout/layout/structures';
import { LayoutHeaderContentFooter } from '@/components/demos/react/layout/layout/header-content-footer';
import { LayoutHeaderSider } from '@/components/demos/react/layout/layout/header-sider';
import { LayoutTheme } from '@/components/demos/react/layout/layout/theme';
import { LayoutSelectedColors } from '@/components/demos/react/layout/layout/selected-colors';
import { LayoutHeaderActions } from '@/components/demos/react/layout/layout/header-actions';
import { LayoutCollapsed } from '@/components/demos/react/layout/layout/collapsed';
import { LayoutCustomTrigger } from '@/components/demos/react/layout/layout/custom-trigger';
import { LayoutOverlay } from '@/components/demos/react/layout/layout/overlay';
import { LayoutResponsive } from '@/components/demos/react/layout/layout/responsive';
import { LayoutFixedHeader } from '@/components/demos/react/layout/layout/fixed-header';
import { LayoutFixedSider } from '@/components/demos/react/layout/layout/fixed-sider';
import { LayoutFullWidth } from '@/components/demos/react/layout/layout/full-width';
import { SplitterBasic } from '@/components/demos/react/layout/splitter/basic';
import { SplitterVertical } from '@/components/demos/react/layout/splitter/vertical';
import { SplitterMultiple } from '@/components/demos/react/layout/splitter/multiple';
import { SplitterLimits } from '@/components/demos/react/layout/splitter/limits';
import { SplitterUnits } from '@/components/demos/react/layout/splitter/units';
import { SplitterCollapsible } from '@/components/demos/react/layout/splitter/collapsible';
import { SplitterControlled } from '@/components/demos/react/layout/splitter/controlled';
import { SplitterNested } from '@/components/demos/react/layout/splitter/nested';
import { SplitterHandle } from '@/components/demos/react/layout/splitter/handle';
import { SplitterColors } from '@/components/demos/react/layout/splitter/colors';
import { SplitterDisabled } from '@/components/demos/react/layout/splitter/disabled';
import { SplitterReset } from '@/components/demos/react/layout/splitter/reset';
import { SplitterStorage } from '@/components/demos/react/layout/splitter/storage';
import { SplitterConditional } from '@/components/demos/react/layout/splitter/conditional';
import { SplitterDynamic } from '@/components/demos/react/layout/splitter/dynamic';
import { SplitterWorkspace } from '@/components/demos/react/layout/splitter/workspace';

export const reactMdxComponents = {
  ...sharedMdxComponents,
  Example,
  ButtonBasic,
  ButtonVariants,
  ButtonSizes,
  ButtonRadius,
  ButtonShapes,
  ButtonIcons,
  ButtonFullWidth,
  ButtonAlign,
  ButtonDisabled,
  ButtonLoading,
  ButtonLoadingSpinner,
  ButtonPosition,
  ButtonActionBasic,
  ButtonSplitBasic,
  ButtonGroupBasic,
  ButtonGroupVariants,
  CheckboxBasic,
  CheckboxSizes,
  CheckboxDisabled,
  CheckboxValidation,
  CheckboxValidationGroup,
  CheckboxCardBasic,
  CheckboxCardOrientation,
  CheckboxCardVariants,
  CheckboxCardIcons,
  CheckboxGroupBasic,
  CheckboxGroupOrientation,
  CheckboxGroupCards,
  InputBasic,
  InputFloating,
  InputTextarea,
  InputPassword,
  InputSizes,
  InputValidation,
  InputIcons,
  InputAddons,
  InputAddonButton,
  InputAddonSelect,
  InputPin,
  InputDecimal,
  InputFormattedDecimal,
  InputPhone,
  InputTags,
  InputTagsLimit,
  InputTagsValidate,
  InputTagsBlur,
  InputDisabled,
  RadioBasic,
  RadioSizes,
  RadioDisabled,
  RadioValidation,
  RadioValidationGroup,
  RadioCardBasic,
  RadioCardOrientation,
  RadioCardVariants,
  RadioCardIcons,
  RadioGroupBasic,
  RadioGroupOrientation,
  RadioGroupCards,
  RatingBasic,
  RatingSizes,
  RatingControlled,
  RatingHover,
  RatingHalf,
  RatingReadOnly,
  RatingCount,
  RatingClear,
  RatingIcon,
  RatingEmoji,
  RatingColors,
  RatingLabel,
  RatingDisabled,
  RatingForm,
  RatingTestimonial,
  SelectBasic,
  SelectFloating,
  SelectSizes,
  SelectMultiple,
  SelectSelectionCount,
  SelectDisabled,
  SelectValidation,
  SliderBasic,
  SliderSizes,
  SliderVariants,
  SliderColors,
  SliderValue,
  SliderRange,
  SliderMinSteps,
  SliderCollisions,
  SliderThumbIcon,
  SliderControlled,
  SliderChangeEnd,
  SliderDisabled,
  SliderValidation,
  SliderSteps,
  SliderAlignment,
  SliderOrigins,
  SliderMarks,
  SliderMarkLabels,
  SliderVertical,
  SliderTooltip,
  SliderForm,
  SwitchBasic,
  SwitchDisabled,
  SwitchLabel,
  SwitchIcons,
  SwitchValidation,
  DatePickerBasic,
  DatePickerRange,
  DatePickerTime,
  DatePickerClockOnly,
  DatePickerMin,
  DatePickerDisabled,
  DatePickerValidation,
  TextEditorBasic,
  TextEditorToolbar,
  TextEditorFormatting,
  TextEditorCounter,
  TextEditorMentions,
  UploadBasic,
  UploadFiles,
  UploadGrid,
  UploadDirection,
  UploadDropzone,
  UploadDropzoneFiles,
  UploadAllowedTypes,
  UploadMaxSize,
  UploadProgress,
  UploadSizes,
  UploadDisabled,
  UploadValidation,
  BadgeBasic,
  BadgeOverflow,
  BadgeDot,
  BadgeStatus,
  BadgeStandalone,
  BadgeOffset,
  BadgeSizes,
  BadgeDynamic,
  BadgeClickable,
  BadgeRibbon,
  BadgeColors,
  BadgeIcons,
  ChipBasic,
  ChipColors,
  ChipSizes,
  ChipRadius,
  ChipImage,
  ChipIcons,
  ChipDelete,
  ChipStatus,
  ChipFilters,
  CardBasic,
  CardVariants,
  CardColors,
  CardStatus,
  CardActions,
  CardMetrics,
  CardTeam,
  CardPricing,
  CardActivity,
  CardImage,
  CardForm,
  PaperBasic,
  PaperActions,
  PaperElevation,
  DividerBasic,
  DividerLabel,
  DividerVertical,
  DividerVariants,
  TypographyBasic,
  TypographyTitle,
  TypographyTitleFontWeight,
  TypographyParagraph,
  TypographyParagraphFontWeight,
  TypographyBlockquote,
  TypographyBlockquoteColors,
  TypographyBlockquoteSizes,
  TypographyKbd,
  TypographyKbdColors,
  TypographyKbdSizes,
  TypographyCode,
  AvatarBasic,
  AvatarSizes,
  AvatarStatus,
  AvatarGroupDemo,
  AccordionBasic,
  AccordionIndicators,
  AccordionMultiple,
  EmptyStateBasic,
  EmptyStateSearch,
  SkeletonBasic,
  SkeletonComposition,
  SearchFieldBasic,
  SearchFieldSizes,
  SearchFieldShortcut,
  SearchFieldDisabled,
  SegmentedControlBasic,
  SegmentedControlIcons,
  SegmentedControlSizes,
  TabsBasic,
  TabsClosable,
  TabsIcons,
  TabsVariants,
  TabsVertical,
  TabsDisabled,
  TabsResponsive,
  TimelineBasic,
  TimelineSizes,
  TimelineVariants,
  TimelineColors,
  TimelineRadius,
  TimelineOpposite,
  TimelineSide,
  TimelineAlternate,
  TimelineItemSide,
  TimelineConnector,
  TimelineLastConnector,
  TimelineComposition,
  TourBasic,
  TourOnce,
  TourMissing,
  TourScroll,
  TransferListBasic,
  TransferListTransferMode,
  TransferListRender,
  TransferListActions,
  TransferListIcons,
  TransferListVisibility,
  TransferListDisabled,
  TransferListTexts,
  TreeViewBasic,
  TreeViewSizes,
  TreeViewVariants,
  TreeViewColors,
  TreeViewDisabled,
  TreeViewControlled,
  TreeViewExpandOn,
  TreeViewIcons,
  TreeViewIndent,
  TreeViewAsync,
  TreeViewSearch,
  TreeViewExpandAll,
  TreeViewLinks,
  TreeViewMultiple,
  TreeViewCheckbox,
  TreeViewMutation,
  AlertBasic,
  AlertStatus,
  AlertHeading,
  AlertVariants,
  AlertEmphasize,
  AlertLists,
  AlertChildren,
  AlertRadius,
  AlertIcons,
  AlertBar,
  DrawerBasic,
  DrawerSize,
  DrawerTabs,
  DrawerFreeContent,
  DrawerClose,
  DrawerRadius,
  DrawerPlacement,
  ModalBasic,
  ModalSize,
  ModalFooter,
  ModalClose,
  ModalClosePopover,
  PopoverBasic,
  PopoverTitle,
  PopoverContent,
  PopoverConfirmation,
  PopoverFullWidth,
  PopoverLongContent,
  PopoverKeyboard,
  PopoverResponsive,
  PopoverDelete,
  PopupConfirmBasic,
  PopupConfirmStatus,
  PopupConfirmDelete,
  PopupConfirmCustomButtons,
  PopupConfirmResult,
  PopupConfirmLongMessage,
  PopupConfirmHook,
  NotificationBasic,
  NotificationStatus,
  NotificationDirection,
  NotificationDuration,
  NotificationStack,
  NotificationPromise,
  NotificationHook,
  SpinnerBasic,
  SpinnerSizes,
  SpinnerStatus,
  SpinnerLabel,
  LoadingBasic,
  LoadingHook,
  LoadingAsync,
  ToggleTipBasic,
  ToggleTipTrigger,
  ToggleTipSizes,
  ToggleTipDirections,
  ToggleTipArrow,
  ToggleTipGap,
  ToggleTipRichContent,
  ToggleTipControlled,
  ToggleTipCloseOnEscape,
  ToggleTipCloseOnOutside,
  ToggleTipFocus,
  ToggleTipIcon,
  ToggleTipForm,
  ToggleTipModal,
  TooltipBasic,
  TooltipDirections,
  TooltipLongText,
  TooltipMultiple,
  TooltipButton,
  TooltipIcon,
  TooltipForm,
  TooltipRealWorld,
  TooltipKeyboard,
  TooltipResponsive,
  BreadcrumbBasic,
  BreadcrumbCurrent,
  BreadcrumbSeparator,
  BreadcrumbIcon,
  BreadcrumbClickable,
  BreadcrumbAction,
  BreadcrumbCustom,
  BreadcrumbMenu,
  BreadcrumbRealWorld,
  BreadcrumbLong,
  BreadcrumbResponsive,
  MenuBasic,
  MenuVariants,
  MenuNested,
  MenuSelected,
  MenuLocked,
  MenuRealWorld,
  MenuKeyboard,
  PaginationBasic,
  PaginationPageSize,
  PaginationCurrent,
  PaginationMany,
  PaginationLarge,
  PaginationEmpty,
  PaginationSingle,
  PaginationResponsive,
  PaginationTotal,
  PaginationQuickJump,
  PaginationLoading,
  PaginationPlayground,
  PaginationKeyboard,
  StepsBasic,
  StepsValidation,
  StepsAutomatic,
  StepsLocale,
  StepsThemeHorizontal,
  StepsThemeVertical,
  StepsIconsHorizontal,
  StepsIconsVertical,
  StepsKeyboard,
  StepsResponsive,
  StepsVertical,
  WizardBasic,
  WizardValidation,
  WizardDrawer,
  WizardLocale,
  WizardEmpty,
  WizardKeyboard,
  ProgressBasic,
  ProgressZero,
  ProgressComplete,
  ProgressValues,
  ProgressEdge,
  ProgressStatus,
  ProgressColors,
  ProgressVisibleValue,
  ProgressReverse,
  ProgressUpload,
  ProgressSizes,
  ProgressCircle,
  ProgressCircleSizes,
  ProgressCircleColors,
  GridBasic,
  GridFlex,
  CssGrid,
  GridColSpan,
  GridRowSpan,
  GridColumns,
  GridBox,
  DnDBasic,
  DnDHandle,
  DnDDisabled,
  DnDColors,
  DiagramBasic,
  DiagramReadOnly,
  DiagramConnect,
  DiagramDisconnect,
  DiagramWithDnD,
  TableBasic,
  TableSearchable,
  TableFilters,
  TableSorting,
  TablePagination,
  TableSelections,
  TableRender,
  TableEditable,
  TableDnd,
  TableGroups,
  TableSticky,
  TableColumns,
  TableActions,
  TableNested,
  TableSubrows,
  TableSubrowsAutoOpen,
  TableRowTone,
  TableRowClick,
  TableServer,
  CalendarBasic,
  CalendarOverlapping,
  CalendarLocale,
  KanbanBoardBasic,
  KanbanBoardFilters,
  KanbanBoardLazyLoad,
  KanbanBoardLoading,
  GanttBasic,
  GanttProductionPlanning,
  GanttResourcePlanning,
  GanttDependencies,
  GanttPlannedVsActual,
  GanttLargeDataset,
  PieBasic,
  PieSize,
  LayoutBasic,
  LayoutStructureTop,
  LayoutStructureHeaderSider,
  LayoutStructureHeaderSiderRight,
  LayoutStructureSide,
  LayoutHeaderContentFooter,
  LayoutHeaderSider,
  LayoutTheme,
  LayoutSelectedColors,
  LayoutHeaderActions,
  LayoutCollapsed,
  LayoutCustomTrigger,
  LayoutOverlay,
  LayoutResponsive,
  LayoutFixedHeader,
  LayoutFixedSider,
  LayoutFullWidth,
  SplitterBasic,
  SplitterVertical,
  SplitterMultiple,
  SplitterLimits,
  SplitterUnits,
  SplitterCollapsible,
  SplitterControlled,
  SplitterNested,
  SplitterHandle,
  SplitterColors,
  SplitterDisabled,
  SplitterReset,
  SplitterStorage,
  SplitterConditional,
  SplitterDynamic,
  SplitterWorkspace,
};
