import { defineMessages } from '@edx/frontend-platform/i18n';

const messages = defineMessages({
  pageTitle: {
    id: 'course-authoring.import.page.title',
    defaultMessage: '{headingTitle} | {courseName} | {siteName}',
  },
  headingTitle: {
    id: 'course-authoring.import.heading.title',
    defaultMessage: 'Workshop import',
    description: '[BW Custom]',
  },
  headingSubtitle: {
    id: 'course-authoring.import.heading.subtitle',
    defaultMessage: 'Tools',
  },
  description1: {
    id: 'course-authoring.import.description1',
    defaultMessage: 'Be sure you want to import a workshop before continuing. The contents of the imported workshop will replace the contents of the existing workshop. You cannot undo a workshop import. Before you proceed, we recommend that you export the current workshop, so that you have a backup copy of it.',
    description: '[BW Custom]',
  },
  description2: {
    id: 'course-authoring.import.description2',
    defaultMessage: 'The workshop that you import must be in a .tar.gz file (that is, a .tar file compressed with GNU Zip). This .tar.gz file must contain a workshop.xml file. It may also contain other files.',
    description: '[BW Custom]',
  },
  description3: {
    id: 'course-authoring.import.description3',
    defaultMessage: 'The import process has five stages. During the first two stages, you must stay on this page. You can leave this page after the unpacking stage has completed. We recommend, however, that you don\'t make important changes to your workshop until the import operation has completed.',
    description: '[BW Custom]',
  },
});

export default messages;
