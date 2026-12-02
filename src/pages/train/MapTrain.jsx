import React from "react";
import styles from "../../assets/css/train/train.module.css";
import leaflet from "leaflet";
import {
	MapContainer,
	TileLayer,
	Marker,
	Popup,
	ZoomControl,
	Polyline
} from "react-leaflet";
import { center, locations, trajets } from "./utils/";
import RailIcon from "../../assets/images/train/rail-road-svgrepo-com.svg?react";
import { Link } from "react-router";

const MONTH_ORDER = {
	janvier: 0,
	fevrier: 1,
	mars: 2,
	avril: 3,
	mai: 4,
	juin: 5,
	juillet: 6,
	aout: 7,
	septembre: 8,
	octobre: 9,
	novembre: 10,
	decembre: 11
};

const normalizeMonth = (monthName) =>
	monthName
		.normalize("NFD")
		.replaceAll(/[\u0300-\u036f]/g, "")
		.toLowerCase();

const getTrajetEntries = (trajetDates = {}) => {
	const entries = [];
	for (const [year, months] of Object.entries(trajetDates)) {
		for (const [monthName, count] of Object.entries(months)) {
			entries.push({ year: Number(year), monthName, count });
		}
	}
	return entries.sort(
		(a, b) =>
			a.year - b.year ||
			(MONTH_ORDER[normalizeMonth(a.monthName)] ?? 12) -
				(MONTH_ORDER[normalizeMonth(b.monthName)] ?? 12)
	);
};

const MapTrain = () => {
	const forMarker = (locations) => {
		let content = [];
		if (!locations) {
			return;
		}
		for (let key of Object.keys(locations)) {
			const cityPin = leaflet.icon({
				iconUrl: locations[key].icons,
				iconSize: [30, 30],
				popupAnchor: [0, 0]
			});
			content.push(
				<Marker
					position={locations[key].coord}
					icon={cityPin}
					key={key}
				>
					<Popup className={styles.popupLoc}>
						<div className={styles.popupBody}>
							<h2 className={styles.popupTitle}>{key}</h2>
							{locations[key].photos.length > 0 && (
								<Link
									to="/train/city"
									className={styles.popupLink}
									state={{
										photos: locations[key].photos,
										city: key
									}}
								>
									Voir les photos ({locations[key].photos.length})
								</Link>
							)}
						</div>
					</Popup>
				</Marker>
			);
		}
		return content;
	};

	const forLine = (trajets) => {
		if (!trajets) {
			return [];
		}
		return Object.entries(trajets).map(([key, trajet]) => {
			let lineColor = "black";
			if (trajet.type === "train") {
				lineColor = "orange";
			} else if (trajet.type === "voiture") {
				lineColor = "gray";
			}
			const dateEntries = getTrajetEntries(trajet.trajets);
			const datesLabel = dateEntries
				.map(({ monthName, year, count }) =>
					count > 1
						? `${monthName} ${year} (×${count})`
						: `${monthName} ${year}`
				)
				.join(", ");

			return (
				<Polyline
					positions={trajet.coords}
					pathOptions={{
						color: lineColor
					}}
					key={key}
				>
					<Popup>
						{key.replace("-", " ")}
						<br />
						distance : {trajet.distance} km
						<br />
						type : {trajet.type}
					</Popup>
				</Polyline>
			);
		});
	};

	const getDistanceTrain = (trajets) => {
		const monthTotals = new Map();
		let total = 0;

		for (const trajet of Object.values(trajets)) {
			if (trajet.type === "voiture") {
				continue;
			}
			for (const { year, monthName, count } of getTrajetEntries(
				trajet.trajets
			)) {
				const normalizedMonth = normalizeMonth(monthName);
				const monthKey = `${year}-${String(
					MONTH_ORDER[normalizedMonth] ?? 99
				).padStart(2, "0")}`;
				const existing = monthTotals.get(monthKey);
				const distance = trajet.distance * count;

				if (existing) {
					existing.distance += distance;
				} else {
					monthTotals.set(monthKey, {
						label: `${monthName} ${year}`,
						distance
					});
				}
				total += distance;
			}
		}

		const sortedMonths = Array.from(monthTotals.entries()).sort(
			([a], [b]) => a.localeCompare(b)
		);

		return [
			<li
				key="total"
				className={`${styles.statCard} ${styles.totalCard}`}
			>
				<RailIcon className={styles.statIcon} />
				<div className={styles.statText}>
					<span className={styles.statLabel}>Distance totale</span>
					<strong className={styles.statValue}>
						{total.toLocaleString("fr-FR")} km
					</strong>
				</div>
			</li>,
			...sortedMonths.map(([monthKey, { label, distance }]) => (
				<li key={monthKey} className={styles.statCard}>
					<RailIcon className={styles.statIcon} />
					<div className={styles.statText}>
						<span className={styles.statLabel}>{label}</span>
						<strong className={styles.statValue}>
							{distance.toLocaleString("fr-FR")} km
						</strong>
					</div>
				</li>
			))
		];
	};
	return (
		<div className={styles.mapTrain}>
			<MapContainer
				center={center}
				zoom={6}
				className={styles.mapLeaflet}
				zoomControl={false}
			>
				<TileLayer
					attribution='ESRI - World Imagery'
					url="http://services.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
				/>
				<ZoomControl position="bottomleft" />
				{forMarker(locations)}
				{forLine(trajets)}
			</MapContainer>
			<div className={styles.infoBackground}>
				<div className={styles.infoContainer}>
					<div className={styles.infoContent}>
						<div className={styles.introCard}>
							<h2 className={styles.infoTitle}>
								Carnet de trajets (2024 – {new Date().getFullYear()})
							</h2>
							<p className={styles.infoDescription}>
								Cette page retrace l&apos;ensemble de mes déplacements
								en train et en voiture de 2024 à{" "}
								{new Date().getFullYear()}. Sur la carte, les
								trajets{" "}
								<span className={styles.badgeTrain}>orange</span>{" "}
								ont été réalisés en train et les trajets{" "}
								<span className={styles.badgeCar}>gris</span> en
								voiture. En cliquant sur les icônes situées sur la
								carte, vous pouvez accéder à une galerie
								d&apos;images pour chaque destination.
							</p>
							<p className={styles.infoSubtext}>
								Retrouvez ci-dessous le récapitulatif des kilomètres
								parcourus en train ainsi que leur répartition
								mensuelle.
							</p>
						</div>

						<div className={styles.statsSection}>
							<h3 className={styles.statsTitle}>
								Distance parcourue en train
							</h3>
							<ul className={styles.statsGrid}>
								{getDistanceTrain(trajets)}
							</ul>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default MapTrain;
