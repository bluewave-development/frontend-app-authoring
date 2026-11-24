import { defineMessages } from '@edx/frontend-platform/i18n';

const messages = defineMessages({
  title1: {
    id: 'course-authoring.export.sidebar.title1',
    defaultMessage: 'Why export a workshop?',
    description: '[BW Custom]',
  },
  description1: {
    id: 'course-authoring.export.sidebar.description1',
    defaultMessage: 'You may want to edit the XML in your workshop directly, outside of {studioShortName}. You may want to create a backup copy of your workshop. Or, you may want to create a copy of your workshop that you can later import into another workshop instance and customize.',
    description: '[BW Custom]',
  },
  exportedContent: {
    id: 'course-authoring.export.sidebar.exportedContent',
    defaultMessage: 'What content is exported?',
  },
  exportedContentHeading: {
    id: 'course-authoring.export.sidebar.exportedContentHeading',
    defaultMessage: 'The following content is exported.',
  },
  content1: {
    id: 'course-authoring.export.sidebar.content1',
    defaultMessage: 'Workshop content and structure',
    description: '[BW Custom]',
  },
  content2: {
    id: 'course-authoring.export.sidebar.content2',
    defaultMessage: 'Workshop dates',
    description: '[BW Custom]',
  },
  content3: {
    id: 'course-authoring.export.sidebar.content3',
    defaultMessage: 'Grading policy',
  },
  content4: {
    id: 'course-authoring.export.sidebar.content4',
    defaultMessage: 'Any group configurations',
  },
  content5: {
    id: 'course-authoring.export.sidebar.content5',
    defaultMessage: 'Settings on the Advanced settings page, including MATLAB API keys and LTI passports',
  },
  notExportedContent: {
    id: 'course-authoring.export.sidebar.notExportedContent',
    defaultMessage: 'The following content is not exported.',
  },
  content6: {
    id: 'course-authoring.export.sidebar.content6',
    defaultMessage: 'Learner-specific content, such as learner grades and discussion forum data',
  },
  content7: {
    id: 'course-authoring.export.sidebar.content7',
    defaultMessage: 'The workshop team',
    description: '[BW Custom]',
  },
  openDownloadFile: {
    id: 'course-authoring.export.sidebar.openDownloadFile',
    defaultMessage: 'Opening the downloaded file',
  },
  openDownloadFileDescription: {
    id: 'course-authoring.export.sidebar.openDownloadFileDescription',
    defaultMessage: 'Use an archive program to extract the data from the .tar.gz file. Extracted data includes the workshop.xml file, as well as subfolders that contain workshop content.',
    description: '[BW Custom]',
  },
  learnMoreButtonTitle: {
    id: 'course-authoring.export.sidebar.learnMoreButtonTitle',
    defaultMessage: 'Learn more about exporting a workshop',
    description: '[BW Custom]',
  },
});

export default messages;
