import { DateTime } from 'luxon';
import * as React from 'react';
import styled from 'styled-components';
import { DEFINE } from '@/index/define';
import { icons } from '@wbtdevlocal/assets';
import { Button, ButtonFullWidthContainer } from '../form/button';
import { Icon } from '../icon/icon';
import { Panel, SpacePanelGridPadding } from '../layout/layout-panel';
import { LayoutBreakpointRem } from '../layout/window-layout';
import { Spacing } from '../primitive/primitive-design';
import { OutLink } from '../text/text-link';
import { fontStyles } from '../text/text-shared';
import { themeTokens } from '../theme/theme-root';

export interface ErrorPanelProps {
	title: string;
	description?: string;
	additional?: React.ReactNode;
}

export const ErrorPanel: React.FC<ErrorPanelProps> = (props) => {
	const { title, description = 'Try refreshing the app', additional } = props;

	function onClickRefresh() {
		window.location.reload();
	}

	return (
		<OuterContainer>
			<ContainerWidthConstraint>
				<Panel>
					<Container>
						<WarningIcon type={icons.informWarningSolid} />
						<TextContainer>
							<Title>
								{title}
							</Title>
							<Description>
								{description}
							</Description>
						</TextContainer>
						<ButtonFullWidthContainer>
							<Button onClick={onClickRefresh}>Refresh</Button>
						</ButtonFullWidthContainer>
						<AppInfo>
							<summary>About Wells Beach Time</summary>
							<p>
								Wells Beach Time uses tides and daylight to help you plan a visit to Wells Beach, Maine.
								{' '}Created by <OutLink href="https://github.com/messman">Andrew Messier</OutLink>.
							</p>
							<p>
								Version {DEFINE.buildVersion}<br />
								Built {DateTime.fromMillis(DEFINE.buildTime).toUTC().toFormat("yyyy-MM-dd HH:mm:ss 'UTC'")}
							</p>
							<p>
								<OutLink href="https://github.com/messman/tidy/issues/new">Report an issue</OutLink>
								{' · '}
								<OutLink href="https://github.com/messman/tidy">View on GitHub</OutLink>
							</p>
						</AppInfo>
						<AdditionalTextContainer>
							{additional}
						</AdditionalTextContainer>
					</Container>
				</Panel>
			</ContainerWidthConstraint>
		</OuterContainer>
	);
};

const WarningIcon = styled(Icon)`
	width: 4rem;
	color: ${themeTokens.inform.unsure};
`;

const OuterContainer = styled.div`
	flex: 1;
	overflow-y: auto;
	position: relative;
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: ${Spacing.dog16};
`;

const ContainerWidthConstraint = styled.div`
	width: 100%;
	max-width: ${LayoutBreakpointRem.c30}rem;
`;

const Container = styled.div`
	padding: ${SpacePanelGridPadding.value};
	display: flex;
	flex-direction: column;
	gap: .5rem;
	align-items: center;
`;

const Title = styled.div`
	${fontStyles.lead.large};
`;

const Description = styled.div`
	${fontStyles.text.medium};
`;

const TextContainer = styled.div`
	display: flex;
	flex-direction: column;
	gap: .125rem;
	align-items: center;
`;

const AdditionalTextContainer = styled.div`
	width: 100%;
`;

const AppInfo = styled.details`
	width: 100%;
	${fontStyles.text.small}

	summary {
		${fontStyles.text.mediumHeavy}
		cursor: pointer;
		padding: .5rem 0;
	}

	p {
		margin: .5rem 0 0;
	}
`;