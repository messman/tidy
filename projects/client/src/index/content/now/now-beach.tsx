import * as React from 'react';
import styled from 'styled-components';
import { useBatchResponse } from '@/index/core/data/data';
import { SizedIcon } from '@/index/core/icon/icon';
import { SpinnerIcon } from '@/index/core/icon/icon-spinner';
import { SpacePanelGridGap } from '@/index/core/layout/layout-panel';
import { fontStyles } from '@/index/core/text/text-shared';
import { themeTokens } from '@/index/core/theme/theme-root';
import { getTimeTwelveHourString } from '@/index/core/time/time';
import { emptyIcon } from '@wbtdevlocal/assets';
import { NowBeachHighlights } from './now-beach-highlights';
import { NowBeachHow } from './now-beach-how';
import { NowBeachUpcoming } from './now-beach-upcoming';
import { NowBeachVisual } from './now-beach-visual';
import { Section } from './section';

const NowBeach_Container = styled.div`
	display: flex;
	flex-direction: column;
	gap: ${SpacePanelGridGap.value};
`;

export const NowBeach: React.FC = (props) => {
	const { } = props;

	const { success, isLoading } = useBatchResponse();
	const { referenceTime } = success!.meta;

	return (
		<Section>
			<NowBeach_Container>
				<LabelContainer>
					<div>Wells, Maine</div>
					<LabelRightContainer>
						<WhiteSpinnerIcon size="small" type={isLoading ? SpinnerIcon : emptyIcon} />
						<span>as of {referenceTime.weekdayLong}, {getTimeTwelveHourString(referenceTime)}</span>
					</LabelRightContainer>
				</LabelContainer>
				<NowBeachVisual />
				<NowBeachHighlights />
				<NowBeachUpcoming />
				<NowBeachHow />
			</NowBeach_Container>
		</Section>
	);
};

const LabelContainer = styled.div`
	width: 100%;
	display: flex;
	flex-wrap: wrap;
	column-gap: .25rem;
	align-items: center;
	${fontStyles.text.mediumHeavy};
	color: ${themeTokens.text.onBackground};
`;

const LabelRightContainer = styled.div`
	margin-left: auto;
	display: flex;
	align-items: center;
	gap: .25rem;
`;

const WhiteSpinnerIcon = styled(SizedIcon)`
	color: white;
`;