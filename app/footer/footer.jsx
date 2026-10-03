export default function Footer() {
    return (
        <footer className="footer pt-40">
            <div className="map-img">
               {/* <img src="../assets/img/footer/map-bg.svg" alt="" /> */}
            </div>
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="footer-links">
                            <ul>
                                {links.map(({ id, link_name, link }) => (
                                    <li key={id}>
                                        <a href={link}>{link_name}</a>
                                    </li>
                                ))}

                            </ul>
                        </div>
                    </div>
                </div>
                <div className="copyright-area">
                    <div className="row align-items-center">
                        <div className="col-md-12">
                            <div className="copyright-area-inner">Developed by <a href="https://polyany.io">Polyany Web Development Company</a></div>
                        </div>

                    </div>
                </div>
            </div>
        </footer>
    )
}

export const links = [
   /* {
        id: 1,
        link_name: "Home",
        link: "/#home"
    },*/
    {
        id: 2,
        link_name: "Topics",
        link: "/#about",
    },
    {
        id: 3,
        link_name: "Speakers",
        link: "/#keynote-speakers"
    },
    {
        id: 10,
        link_name: "Program",
        link: "/#program",
    },
    {
        id: 4,
        link_name: "Committee",
        link: "/#committee"
    },
    {
        id: 5,
        link_name: "Papers",
        link: "/#past-papers",
    },
    {
        id: 6,
        link_name: "Dates",
        link: "/#dates",
    },
    {
        id: 7,
        link_name: "Venue",
        link: "/#venue-section",
    },
    {
        id: 8,
        link_name: "Registration",
        link: "/#pricing",
    },
    {
        id: 9,
        link_name: "Paper Upload",
        link: "/paper-upload"
    }
]