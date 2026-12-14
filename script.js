document.title = "Portfolio";

// header
class CustomHeader extends HTMLElement {

    connectedCallback() {

        const breadcrumb = JSON.parse(this.getAttribute("breadcrumb"));

        this.innerHTML = `
            <header class="header">

                <nav class="header__breadcrumb" aria-label="Fil d'Ariane">
                ${breadcrumb.map((item, index) => ` 
                    ${index > 0 ? '<span class="header_breadcrumb">|</span>' : ''} 
                <a id="header" href="${item.url}">${item.name}</a> `).join("")}</nav

                <div>
                    <p>Simon DURAND</p>
                </div>

            </header>
            <div class="block-landscape">
                <p>🔄 Merci de tourner votre appareil à la verticale pour une meilleure expérience.</p>
            </div>
        `;
    }

}

customElements.define("custom-header", CustomHeader);


// footer
class CustomFooter extends HTMLElement {

    connectedCallback() {

        const breadcrumb = JSON.parse(this.getAttribute("breadcrumb"));

        this.innerHTML = `
            <footer class="footer">

                

                <div class="gap10 flex-direction-column"  style="
                margin:1rem 0rem 1rem 0rem;
                ">
                    <a href="../index.html">Portfolio 2026</a>
                    <div class="gap20" style="
                    flex-direction: row;
                    flex-wrap: wrap;">
                    
                    

                        <div class="flex-direction-column" style="min-width:130px">
                            <a href="../charte-graphique.html">Charte Graphique</a>
                            <a href="../Charte-Graphique/A1Pas.html">À 1 Pas</a>
                            <a href="../Charte-Graphique/Meyris.html">Meyris</a>
                            <a href="../Charte-Graphique/TapBreizh.html">Tap Breizh</a>
                            <a href="../Charte-Graphique/Piuma.html">Piuma</a>
                        </div>
                        <div class="flex-direction-column" style="min-width:130px">
                            <a href="../ui-design.html">Ui Design</a>
                            <a href="../Ui-Design/Dpe.html">DPE</a>
                            <a href="../Ui-Design/Mnhn.html">MNHN</a>
                            <a href="../Ui-Design/Sinoe.html">SINOE</a>
                        </div>
                        <div class="flex-direction-column" style="min-width:130px">
                            <a href="../motion-design.html">Motion Design</a>
                            <a href="../Motion-Design/Ctf-Vannes.html">CTF Vannes</a>
                            <a href="../Motion-Design/Mon-Univers.html">Mon Univers</a>
                            <a href="../Motion-Design/Thaky.html">Thaky</a>
                        </div>
                        <div class="flex-direction-column" style="min-width:130px">
                            <a href="../print.html">Print</a>
                            <a href="../Print/Affiche-Cse.html">Affiche CSE</a>
                            <a href="../Print/Agile-Tour.html">Agile Tour</a>
                            <a href="../Print/Cv-Scalian.html">CV Scalian</a>
                            <a href="../Print/Print/HP&HxH.html">Poster Harry Potter</a>
                            <a href="../Print/Print/Terdici.html">Terdici</a>
                        </div>
                        <div class="flex-direction-column" style="min-width:130px">
                            <a href="../illustrations.html">Illustrations</a>
                            <a href="../Illustrations/Bali.html">Bali</a>
                            <a href="../Illustrations/Port-Cros.html">Port-Cros</a>
                        </div>
                    </div>
                </div>
                <div>
                    <img src="../Images/-fonctionnement-/Triangle.svg">
                </div>

            </footer>
        `;
    }

}

customElements.define("custom-footer", CustomFooter);




