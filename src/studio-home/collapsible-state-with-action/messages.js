import { defineMessages } from '@edx/frontend-platform/i18n';

const messages = defineMessages({
  deniedCollapsibleTitle: {
    id: 'course-authoring.studio-home.collapsible.denied.title',
    defaultMessage: 'Your workshop creator request status',
    description: '[BW Custom]',
  },
  deniedCollapsibleDescription: {
    id: 'course-authoring.studio-home.collapsible.denied.description',
    defaultMessage: '{studioName} is a hosted solution for our xConsortium partners and selected guests. Workshops for which you are a team member appear above for you to edit, while workshop creator privileges are granted by {platformName}. Our team has completed evaluating your request.',
    description: '[BW Custom]',
  },
  deniedCollapsibleActionTitle: {
    id: 'course-authoring.studio-home.collapsible.denied.action.title',
    defaultMessage: 'Your workshop creator request status:',
    description: '[BW Custom]',
  },
  deniedCollapsibleState: {
    id: 'course-authoring.studio-home.collapsible.denied.state',
    defaultMessage: 'Denied',
  },
  deniedCollapsibleActionText: {
    id: 'course-authoring.studio-home.collapsible.denied.action.text',
    defaultMessage: 'Your request did not meet the criteria/guidelines specified by {platformName} Staff.',
  },
  pendingCollapsibleTitle: {
    id: 'course-authoring.studio-home.collapsible.pending.title',
    defaultMessage: 'Your workshop creator request status',
    description: '[BW Custom]',
  },
  pendingCollapsibleDescription: {
    id: 'course-authoring.studio-home.collapsible.pending.description',
    defaultMessage: '{studioName} is a hosted solution for our xConsortium partners and selected guests. Workshops for which you are a team member appear above for you to edit, while workshop creator privileges are granted by {platformName}. Our team is currently evaluating your request.',
    description: '[BW Custom]',
  },
  pendingCollapsibleActionTitle: {
    id: 'course-authoring.studio-home.collapsible.pending.action.title',
    defaultMessage: 'Your workshop creator request status:',
    description: '[BW Custom]',
  },
  pendingCollapsibleState: {
    id: 'course-authoring.studio-home.collapsible.pending.state',
    defaultMessage: 'Pending',
  },
  pendingCollapsibleActionText: {
    id: 'course-authoring.studio-home.collapsible.pending.action.text',
    defaultMessage: 'Your request is currently being reviewed by {platformName} staff and should be updated shortly.',
  },
  unrequestedCollapsibleTitle: {
    id: 'course-authoring.studio-home.collapsible.unrequested.title',
    defaultMessage: 'Becoming a workshop creator in {studioShortName}',
    description: '[BW Custom]',
  },
  unrequestedCollapsibleDescription: {
    id: 'course-authoring.studio-home.collapsible.unrequested.description',
    defaultMessage: '{studioName} is a hosted solution for our xConsortium partners and selected guests. Workshops for which you are a team member appear above for you to edit, while workshop creator privileges are granted by {platformName}. Our team will evaluate your request and provide you feedback within 24 hours during the work week.',
    description: '[BW Custom]',
  },
  unrequestedCollapsibleDefaultButton: {
    id: 'course-authoring.studio-home.collapsible.unrequested.button.default',
    defaultMessage: 'Request the ability to create workshops',
    description: '[BW Custom]',
  },
  unrequestedCollapsiblePendingButton: {
    id: 'course-authoring.studio-home.collapsible.unrequested.button.pending',
    defaultMessage: 'Submitting your request',
  },
  unrequestedCollapsibleFailedButton: {
    id: 'course-authoring.studio-home.collapsible.unrequested.button.failed',
    defaultMessage: 'Sorry, there was error with your request',
  },
});

export default messages;
