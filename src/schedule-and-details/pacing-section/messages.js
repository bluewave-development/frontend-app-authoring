import { defineMessages } from '@edx/frontend-platform/i18n';

const messages = defineMessages({
  pacingTitle: {
    id: 'course-authoring.schedule.pacing.title',
    defaultMessage: 'Workshop pacing',
    description: '[BW Custom]',
  },
  pacingDescription: {
    id: 'course-authoring.schedule.pacing.description',
    defaultMessage: 'Set the pacing for this workshop',
    description: '[BW Custom]',
  },
  pacingRestriction: {
    id: 'course-authoring.schedule.pacing.restriction',
    defaultMessage: 'Workshop pacing cannot be changed once a workshop has started',
    description: '[BW Custom]',
  },
  pacingTypeInstructorLabel: {
    id: 'course-authoring.schedule.pacing.radio.instructor.label',
    defaultMessage: 'Instructor-paced',
  },
  pacingTypeInstructorDescription: {
    id: 'course-authoring.schedule.pacing.radio.instructor.description',
    defaultMessage:
      'Instructor-paced workshops progress at the pace that the workshop author sets. You can configure release dates for workshop content and due dates for assignments.',
    description: '[BW Custom]',
  },
  pacingTypeSelfLabel: {
    id: 'course-authoring.schedule.pacing.radio.self-paced.label',
    defaultMessage: 'Self-paced',
  },
  pacingTypeSelfDescription: {
    id: 'course-authoring.schedule.pacing.radio.self-paced.description',
    defaultMessage: 'Self-paced workshops offer suggested due dates for assignments or exams based on the learner’s enrollment date and the expected workshop duration. These workshops offer learners flexibility to modify the assignment dates as needed.',
    description: '[BW Custom]',
  },
});

export default messages;
