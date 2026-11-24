import { defineMessages } from '@edx/frontend-platform/i18n';

const messages = defineMessages({
  requirementsEntrance: {
    id: 'course-authoring.schedule-section.requirements.entrance.label',
    defaultMessage: 'Entrance exam',
  },
  requirementsEntranceCollapseTitle: {
    id: 'course-authoring.schedule-section.requirements.entrance.collapse.title',
    defaultMessage: 'Require students to pass an exam before beginning the workshop.',
    description: '[BW Custom]',
  },
  requirementsEntranceCollapseParagraph: {
    id: 'course-authoring.schedule-section.requirements.entrance.collapse.paragraph',
    defaultMessage: 'You can now view and author your workshop entrance exam from the {hyperlink}.',
    description: '[BW Custom]',
  },
  requirementsEntranceCollapseHyperlink: {
    id: 'course-authoring.schedule-section.requirements.entrance.collapse.hyperlink',
    defaultMessage: 'workshop outline',
    description: '[BW Custom]',
  },
});

export default messages;
