import { defineMessages } from '@edx/frontend-platform/i18n';

const messages = defineMessages({
  rerunCourseDescription: {
    id: 'course-authoring.course-rerun.form.description',
    defaultMessage: 'Provide identifying information for this re-run of the workshop. The original workshop is not affected in any way by a re-run. {strong}',
    description: '[BW Custom]',
  },
  rerunCourseDescriptionStrong: {
    id: 'course-authoring.course-rerun.form.description.strong',
    defaultMessage: 'Note: Together, the organization, workshop number, and workshop run must uniquely identify this new workshop instance.',
    description: '[BW Custom]',
  },
});

export default messages;
