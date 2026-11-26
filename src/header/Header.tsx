import React, { useEffect } from 'react';
import { StudioHeader } from '@edx/frontend-component-header';
import { getConfig } from '@edx/frontend-platform';
import { useIntl } from '@edx/frontend-platform/i18n';
import { type Container, useToggle } from '@openedx/paragon';

import { useWaffleFlags } from '../data/apiHooks';
import { useHelpUrls } from '../help-urls/hooks';
import { SearchModal } from '../search-modal';
import {
  useContentMenuItems, useLibraryToolsMenuItems, useSettingMenuItems, useToolsMenuItems,
} from './hooks';
import messages from './messages';

const DEFAULT_STUDIO_HELP_URL = 'https://edx.readthedocs.io/projects/open-edx-building-and-running-a-course/en/open-release-olive.master/index.html';

type ContainerPropsType = Omit<React.ComponentProps<typeof Container>, 'children'>;

interface HeaderProps {
  contextId?: string,
  number?: string,
  org?: string,
  title?: string,
  isHiddenMainMenu?: boolean,
  isLibrary?: boolean,
  containerProps?: ContainerPropsType,
}

const Header = ({
  contextId = '',
  org = '',
  number = '',
  title = '',
  isHiddenMainMenu = false,
  isLibrary = false,
  containerProps = {},
}: HeaderProps) => {
  const intl = useIntl();
  const waffleFlags = useWaffleFlags();

  const [isShowSearchModalOpen, openSearchModal, closeSearchModal] = useToggle(false);

  const studioBaseUrl = getConfig().STUDIO_BASE_URL;
  const meiliSearchEnabled = [true, 'true'].includes(getConfig().MEILISEARCH_ENABLED);
  const { home: studioHelpHomeUrl } = useHelpUrls(['home']) as { home?: string };
  const helpLabel = intl.formatMessage(messages['header.help.label']);
  const helpUrl = studioHelpHomeUrl || DEFAULT_STUDIO_HELP_URL;

  useEffect(() => {
    const headerEl = document.querySelector('header.studio-header');
    if (!headerEl) {
      return;
    }

    let helpLink = document.getElementById('bw-studio-header-help-link') as HTMLAnchorElement | null;
    if (!helpLink) {
      helpLink = document.createElement('a');
      helpLink.id = 'bw-studio-header-help-link';
      helpLink.className = 'nav-link bw-studio-help-link mr-3';
      helpLink.target = '_blank';
      helpLink.rel = 'noopener noreferrer';
      helpLink.style.color = 'var(--pgn-color-gray-700, #454545)';
      helpLink.style.fontWeight = '400';
      helpLink.style.fontSize = '1rem';
      helpLink.style.display = 'inline-flex';
      helpLink.style.alignItems = 'center';

      const menuTriggerBtn = headerEl.querySelector('button.menu-trigger');
      const dropdownContainer = menuTriggerBtn?.closest('.dropdown') || menuTriggerBtn;
      if (dropdownContainer && dropdownContainer.parentNode) {
        dropdownContainer.parentNode.insertBefore(helpLink, dropdownContainer);
      } else {
        const rightContainer = headerEl.querySelector('.secondary-menu-container, .pgn__action-row');
        if (rightContainer) {
          rightContainer.appendChild(helpLink);
        }
      }
    }

    helpLink.href = helpUrl;
    helpLink.textContent = helpLabel;
  }, [helpLabel, helpUrl]);

  const contentMenuItems = useContentMenuItems(contextId);
  const settingMenuItems = useSettingMenuItems(contextId);
  const toolsMenuItems = useToolsMenuItems(contextId);
  const libraryToolsMenuItems = useLibraryToolsMenuItems(contextId);
  const mainMenuDropdowns = !isLibrary ? [
    {
      id: `${intl.formatMessage(messages['header.links.content'])}-dropdown-menu`,
      buttonTitle: intl.formatMessage(messages['header.links.content']),
      items: contentMenuItems,
    },
    {
      id: `${intl.formatMessage(messages['header.links.settings'])}-dropdown-menu`,
      buttonTitle: intl.formatMessage(messages['header.links.settings']),
      items: settingMenuItems,
    },
    {
      id: `${intl.formatMessage(messages['header.links.tools'])}-dropdown-menu`,
      buttonTitle: intl.formatMessage(messages['header.links.tools']),
      items: toolsMenuItems,
    },
  ] : [{
    id: `${intl.formatMessage(messages['header.links.tools'])}-dropdown-menu`,
    buttonTitle: intl.formatMessage(messages['header.links.tools']),
    items: libraryToolsMenuItems,
  }];

  const getOutlineLink = () => {
    if (isLibrary) {
      return `/library/${contextId}`;
    }
    return waffleFlags.useNewCourseOutlinePage ? `/course/${contextId}` : `${studioBaseUrl}/course/${contextId}`;
  };

  return (
    <>
      <StudioHeader
        org={org}
        number={number}
        title={title}
        isHiddenMainMenu={isHiddenMainMenu}
        mainMenuDropdowns={mainMenuDropdowns}
        outlineLink={getOutlineLink()}
        searchButtonAction={meiliSearchEnabled ? openSearchModal : undefined}
        containerProps={containerProps}
        isNewHomePage={waffleFlags.useNewHomePage}
      />
      {meiliSearchEnabled && (
        <SearchModal
          isOpen={isShowSearchModalOpen}
          courseId={isLibrary ? undefined : contextId}
          onClose={closeSearchModal}
        />
      )}
    </>
  );
};

export default Header;
