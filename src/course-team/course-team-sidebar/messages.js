import { defineMessages } from '@edx/frontend-platform/i18n';

const messages = defineMessages({
  sidebarTitle: {
    id: 'course-authoring.course-team.sidebar.title',
    defaultMessage: 'Workshop team roles',
    description: '[BW Custom]',
  },
  sidebarAbout_1: {
    id: 'course-authoring.course-team.sidebar.about-1',
    defaultMessage: 'Workshop team members with the Staff role are workshop co-authors. They have full writing and editing privileges on all workshop content.',
    description: '[BW Custom]',
  },
  sidebarAbout_2: {
    id: 'course-authoring.course-team.sidebar.about-2',
    defaultMessage: 'Admins are workshop team members who can add and remove other workshop team members.',
    description: '[BW Custom]',
  },
  sidebarAbout_3: {
    id: 'course-authoring.course-team.sidebar.about-3',
    defaultMessage: 'All workshop team members can access content in Studio, the LMS, and Insights, but are not automatically enrolled in the workshop.',
    description: '[BW Custom]',
  },
  ownershipTitle: {
    id: 'course-authoring.course-team.sidebar.ownership.title',
    defaultMessage: 'Transferring ownership',
  },
  ownershipDescription: {
    id: 'course-authoring.course-team.sidebar.ownership.description',
    defaultMessage: 'Every workshop must have an Admin. If you are the Admin and you want to transfer ownership of the workshop, click {strong} to make another user the Admin, then ask that user to remove you from the Workshop Team list.',
    description: '[BW Custom]',
  },
  helpInfoSidebarTitle: {
    id: 'course-authoring.course-team.sidebar.helpInfoSidebarTitle',
    defaultMessage: 'Need help across multiple workshops?',
    description: '[BW Custom]',
  },
  helpInfoDescription: {
    id: 'course-authoring.course-team.sidebar.helpInfoDescription',
    defaultMessage: 'Email {email_address} to add, remove, or update user access in bulk.',
  },
  addAdminAccess: {
    id: 'course-authoring.course-team.sidebar.ownership.addAdminAccess',
    defaultMessage: 'Add admin access',
  },
});

export default messages;
