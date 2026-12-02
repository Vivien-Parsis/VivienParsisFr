import React from "react";
import styles from "../../assets/css/legal/mentionsLegales.module.css";

const MentionsLegales = () => {
	return (
		<div className={styles.legalContainer}>
			<div className={styles.contentWrapper}>
				<h1 className={styles.pageTitle}>Mentions légales</h1>

				<div className={styles.sectionsList}>
					<section className={styles.card}>
						<h2>1. Éditeur du site</h2>
						<p>
							Le présent site est un site personnel à but non
							commercial, édité à titre particulier par :
						</p>
						<ul className={styles.infoList}>
							<li>
								<strong>Nom et prénom :</strong> Vivien Parsis
							</li>
							<li>
								<strong>Contact :</strong>{" "}
								<span>
									vivienparsis.perso@gmail.com
								</span>
							</li>
						</ul>
					</section>

					<section className={styles.card}>
						<h2>2. Hébergement</h2>
						<p>Le site est hébergé par :</p>
						<ul className={styles.infoList}>
							<li>
								<strong>Hébergeur :</strong> OVHcloud (serveur
								localisé au Royaume-Uni, Angleterre)
							</li>
							<li>
								<strong>Raison sociale :</strong>{" "}
								<span>OVH Ltd</span>
							</li>
							<li>
								<strong>Adresse du siège :</strong>{" "}
								<span>
									2 rue Kellermann 59100 Roubaix
								</span>
							</li>
							<li>
								<strong>Site web :</strong>{" "}
								<a
									href="https://www.ovhcloud.com"
									target="_blank"
									rel="noreferrer"
								>
									https://www.ovhcloud.com
								</a>
							</li>
						</ul>
					</section>

					<section className={styles.card}>
						<h2>3. Propriété intellectuelle</h2>
						<p>
							L&apos;ensemble des contenus présents sur ce site
							(textes, photographies, graphismes, code source) est
							la propriété de Vivien Parsis, sauf mention
							contraire (bibliothèques open-source, icônes ou
							données cartographiques OpenStreetMap). Toute
							reproduction sans autorisation préalable est
							interdite.
						</p>
					</section>

					<section className={styles.card}>
						<h2>4. Données personnelles et cookies</h2>
						<p>
							Ce site est un site personnel vitrine : il ne
							collecte aucune donnée personnelle et n&apos;utilise
							aucun cookie de suivi, publicitaire ou
							d&apos;analyse d&apos;audience.
						</p>
						<p>
							Lors de la navigation, des ressources externes sont
							toutefois sollicitées pour l&apos;affichage du site
							(fonds de carte OpenStreetMap et hébergement des
							médias sur Cloudflare R2), ce qui implique la
							transmission technique de votre adresse IP à ces
							services tiers.
						</p>
					</section>
				</div>
			</div>
		</div>
	);
};

export default MentionsLegales;
