import * as React from 'react';
import styled from 'styled-components';
import { useBatchResponseSuccess } from '@/index/core/data/data';
import { buttonResetStyles } from '@/index/core/form/button';
import { Icon } from '@/index/core/icon/icon';
import { borderRadiusStyle } from '@/index/core/primitive/primitive-design';
import { fontStyles } from '@/index/core/text/text-shared';
import { TimeTextUnit } from '@/index/core/text/text-unit';
import { themeTokens } from '@/index/core/theme/theme-root';
import { getTimeTwelveHourString } from '@/index/core/time/time';
import { icons } from '@wbtdevlocal/assets';
import { AstroSunRiseSet, keyForNumberEnumValue, mapNumberEnumValue, WeatherPointHourly, WeatherStatusType, WeatherWindDirection } from '@wbtdevlocal/iso';
import { WeatherIcon, WeatherIconDayNight } from '../common/weather/weather-icon';
import { capitalizeFirst, weatherStatusDescription } from '../common/weather/weather-utility';

const Container = styled.div`
	display: flex;
	gap: .5rem;
	padding: .5rem;
	overflow-x: auto;
	width: 100%;
	background-color: ${themeTokens.background.tint.medium};
`;

const EntryContainer = styled.div`
	display: flex;
	flex-direction: column;
	gap: .25rem;
	align-items: center;
`;

const HourButton = styled.button`
	${buttonResetStyles}
	${borderRadiusStyle}
	flex-shrink: 0;
	min-width: 2.75rem;
	padding: .25rem;

	&:hover, &[aria-pressed="true"] {
		background-color: ${themeTokens.background.tint.darker};
	}

	&[aria-pressed="true"] {
		box-shadow: inset 0 -2px ${themeTokens.text.distinct};
	}
`;

const Details = styled.div`
	${fontStyles.text.small}
	padding: 0 .75rem;
`;

const Measurements = styled.dl`
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(max(6.25rem, 30%), 1fr));
	gap: .5rem;
	margin: .5rem 0 0;

	dd {
		${fontStyles.text.mediumHeavy}
		margin: 0;
	}
`;

const TimeText = styled.div`
	${fontStyles.text.smallHeavy}
`;

const ValueText = styled.div`
	${fontStyles.text.medium}
`;

const SunIcon = styled(Icon)`
	color: ${themeTokens.content.sun};

`;

function isAstroSunRiseSet(value: unknown): value is AstroSunRiseSet {
	return !!value && (value as AstroSunRiseSet).isSunrise !== undefined;
}

/** Expects [0, 100] */
function roundRain(value: number): number {
	return Math.round(value / 5) * 5;
}

function describeHour(hour: WeatherPointHourly): string {
	const status = mapNumberEnumValue(WeatherStatusType, weatherStatusDescription, hour.status);
	return `${hour.time.weekdayLong}, ${getTimeTwelveHourString(hour.time)} · ${capitalizeFirst(status.nowItIs)}`;
}

const HourDetails: React.FC<{ hour: WeatherPointHourly }> = ({ hour }) => {
	const wind = Math.round(hour.wind);
	const direction = keyForNumberEnumValue(WeatherWindDirection, hour.windDirection);

	return (
		<>
			<ValueText>{describeHour(hour)}</ValueText>
			<Measurements>
				<div><dt>Feels like</dt><dd>{Math.round(hour.tempFeelsLike)}&deg;F</dd></div>
				<div><dt>Dew point</dt><dd>{Math.round(hour.dewPoint)}&deg;F</dd></div>
				<div><dt>Humidity</dt><dd>{Math.round(hour.humidity * 100)}%</dd></div>
				<div><dt>Visibility</dt><dd>{hour.visibility === null ? '6+ mi' : `${hour.visibility} mi`}</dd></div>
				<div><dt>Wind</dt><dd>{wind ? `${direction} ${wind} mph` : 'Calm'}</dd></div>
				<div><dt>Precipitation</dt><dd>{roundRain(hour.pop * 100)}%</dd></div>
				<div><dt>Cloud cover</dt><dd>{Math.round(hour.cloudCover * 100)}%</dd></div>
				<div><dt>UV index</dt><dd>{Math.round(hour.uvi)}</dd></div>
				<div><dt>Pressure</dt><dd>{Math.round(hour.pressure)} mb</dd></div>
			</Measurements>
		</>
	);
};

export const NowWeatherSummaryHourly: React.FC = () => {

	const { now } = useBatchResponseSuccess();
	const [selectedId, setSelectedId] = React.useState<string | null>(null);
	const selected = now.weather.hourly.find(entry => entry.id === selectedId);

	const hourlyRender = now.weather.hourly.map((hourlyOrSun) => {
		if (isAstroSunRiseSet(hourlyOrSun)) {
			const { time, isSunrise } = hourlyOrSun;
			return (
				<EntryContainer key={hourlyOrSun.id}>
					<TimeText>
						<TimeTextUnit dateTime={time} />
					</TimeText>
					<WeatherIcon
						rain={null}
						type={<SunIcon type={isSunrise ? icons.astroSunrise : icons.astroSundown} />}
						isTransparent={true}
					/>
					<ValueText>{isSunrise ? 'Sunrise' : 'Sunset'}</ValueText>
				</EntryContainer>
			);
		}

		const { id, time, isDaytime, pop, status, temp } = hourlyOrSun;
		const isSelected = id === selectedId;
		return (
			<HourButton
				key={id}
				type="button"
				aria-label={`${describeHour(hourlyOrSun)}, ${Math.round(temp)}°F`}
				aria-pressed={isSelected}
				onClick={() => setSelectedId(isSelected ? null : id)}
			>
				<EntryContainer>
					<TimeText>
						<TimeTextUnit dateTime={time} isHourOnly={true} />
					</TimeText>
					<WeatherIconDayNight
						isDay={isDaytime}
						rain={roundRain(pop * 100)}
						status={status}
						isTransparent={true}
					/>
					<ValueText>{Math.round(temp)}&deg;</ValueText>
				</EntryContainer>
			</HourButton>
		);
	});


	return (
		<>
			<Container>{hourlyRender}</Container>
			<Details aria-live="polite">
				{selected && !isAstroSunRiseSet(selected)
					? <HourDetails hour={selected} />
					: 'Select an hour for details.'}
			</Details>
		</>
	);
};