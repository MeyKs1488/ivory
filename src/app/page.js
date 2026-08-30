'use client'
import Image from "next/image"
import { useState } from "react";
import styles from './page.module.css';

export default function Page() {
  const [openMenu, setOpenMenu] = useState(false);

  // --- ЛОГІКА СЛАЙДЕРА ADVANTAGES ---
  const [advImages, setAdvImages] = useState([
    "1-1.png", 
    "2-1.png", 
    "3-1.png"
  ]);

  const handleNext = () => {
    setAdvImages((prevImages) => {
      const newArray = [...prevImages];
      const firstItem = newArray.shift();
      newArray.push(firstItem);
      return newArray;
    });
  };

  const handlePrev = () => {
    setAdvImages((prevImages) => {
      const newArray = [...prevImages];
      const lastItem = newArray.pop();
      newArray.unshift(lastItem);
      return newArray;
    });
  };
  // ----------------------------------

  return (
    <div className={styles.pageContainer}>
      
      {/* ================= HEADER (DESKTOP) ================= */}
      <header className={styles.headerDesktop}>
        <nav className={styles.navLeft}>
          <a href="#about" className={styles.navLink}>ABOUT US</a>
          <a href="#advantages" className={styles.navLink}>ADVANTAGES</a>
        </nav>
        {/* Робимо логотип клікабельним, щоб він повертав нагору сторінки */}
        <a href="#home" className={styles.logo} style={{textDecoration: 'none'}}>IVORY</a>
        <nav className={styles.navRight}>
          <a href="#apartments" className={styles.navLink}>APARTMENTS</a>
          <a href="#contacts" className={styles.navLink}>CONTACTS</a>
        </nav>
      </header>

      {/* ================= HEADER (MOBILE) ================= */}
      <header className={styles.headerMobile}>
        <a href="#home" className={styles.logoMobile} style={{textDecoration: 'none'}}>IVORY</a>
        <button className={styles.burgerMenuBtn} onClick={() => setOpenMenu(!openMenu)}>
          <img 
            src={openMenu ? "/img_3528.png" : "/img_3529.png"} 
            alt={openMenu ? "Close Menu" : "Open Menu"} 
            className={styles.burgerIconImg}
          />
        </button>
      </header>
      
      {/* ================= MOBILE MENU OVERLAY ================= */}
      {openMenu && (
        <div className={styles.mobileMenuOverlay}>
          <a href="#home" className={`${styles.mobileMenuItem} ${styles.activeMenuItem}`} onClick={() => setOpenMenu(false)} style={{textDecoration: 'none'}}>
            <p className={styles.menuItemNumber}>01</p>
            <h1 className={styles.menuItemTitle}>HOME</h1>
            <img src="/img_3527.png" alt="Arrow Right" className={styles.menuItemImg} />
          </a>

          <a href="#about" className={styles.mobileMenuItem} onClick={() => setOpenMenu(false)} style={{textDecoration: 'none'}}>
            <p className={styles.menuItemNumber}>02</p>
            <h1 className={styles.menuItemTitle}>ABOUT US</h1>
            <img src="/img_3527.png" alt="Arrow Right" className={styles.menuItemImg} />
          </a>

          <a href="#advantages" className={styles.mobileMenuItem} onClick={() => setOpenMenu(false)} style={{textDecoration: 'none'}}>
            <p className={styles.menuItemNumber}>03</p>
            <h1 className={styles.menuItemTitle}>ADVANTAGES</h1>
            <img src="/img_3527.png" alt="Arrow Right" className={styles.menuItemImg} />
          </a>

          <a href="#apartments" className={styles.mobileMenuItem} onClick={() => setOpenMenu(false)} style={{textDecoration: 'none'}}>
            <p className={styles.menuItemNumber}>04</p>
            <h1 className={styles.menuItemTitle}>APARTMENTS</h1>
            <img src="/img_3527.png" alt="Arrow Right" className={styles.menuItemImg} />
          </a>

          <a href="#contacts" className={styles.mobileMenuItem} onClick={() => setOpenMenu(false)} style={{textDecoration: 'none'}}>
            <p className={styles.menuItemNumber}>05</p>
            <h1 className={styles.menuItemTitle}>CONTACTS</h1>
            <img src="/img_3527.png" alt="Arrow Right" className={styles.menuItemImg} />
          </a>
        </div>
      )}


      <main className={styles.mainContent}>
        
        {/* ================= СЕКЦІЯ: HOME ================= */}
        <section id="home">
          {/* HERO SECTION (DESKTOP) */}
          <div className={styles.heroDesktop}>
              <div className={styles.heroImagesWrapper}>
                  <img src="/1-3.png" alt="floor1" className={styles.heroImgItem13} />
                  <img src="/3-3.png" alt="floor1" className={styles.heroImgItem33} />
                  <img src="/2-3.png" alt="floor1" className={styles.heroImgItem23} />
              </div>
              <div className={styles.heroBlock}>
              <div className={styles.heroTextBlock}>
                <p className={styles.heroDescription}>
                  A MASTERPIECE<br />OF MODERN ARCHITECTURE REDEFINING<br />THE SKYLINE WITH ELEGANCE AND<br />UNMATCHED COMFORT.
                </p>
                </div>
                <div className={styles.heroBtnWrapper}>
                  <a href="#book" className={styles.bookNowLink}>
                    <span className={styles.arrowIcon}>→</span>
                    <span className={styles.bookNowText}>BOOK NOW</span>
                  </a>
                </div>
              </div>
              <h1 className={styles.heroTitle}>RESIDENCE</h1>
          </div>

          {/* HERO SECTION (MOBILE) */}
          <div className={styles.heroMobile}>
            <div className={styles.heroMobileImages}>
              <img src="/1-3.png" alt="floor1" className={styles.heroMobileImg} />
              <img src="/2-3.png" alt="floor1" className={styles.heroMobileImg} />
              <img src="/3-3.png" alt="floor1" className={styles.heroMobileImg} />
            </div>
            <h1 className={styles.heroMobileTitle}>RESI-<br />DENCE</h1>
            <p className={styles.heroMobileDesc}>
              A MASTERPIECE<br />OF MODERN ARCHITECTURE REDEFINING<br />THE SKYLINE WITH ELEGANCE AND<br />UNMATCHED COMFORT.
            </p>
            <a href="#book" className={styles.mobileBookNowLink}>
              <hr className={styles.arrowMobileIcon}/>
              <span className={styles.bookNowMobileText}>BOOK NOW</span>
            </a>
          </div>
        </section>


        {/* ================= СЕКЦІЯ: ABOUT US ================= */}
        <section id="about">
          {/* ABOUT SECTION (DESKTOP) */}
          <div className={styles.aboutDesktop}>
            <div className={styles.aboutHeader}>
              <span className={styles.sectionNumber}>/001</span>
              <h2 className={styles.sectionTitle}>ABOUT IVORY</h2>
              <div className={styles.aboutTopText}>
                <p>EVERY PROJECT BEGINS<br />WITH AN IN-DEPTH ANALYSIS OF THE<br />LOCATION, ITS RHYTHM, LIGHT, AND<br />CONTEXT. THIS ALLOWS US TO DESIGN<br />RESIDENCES THAT FEEL NATURAL,<br />BALANCED, AND AUTHENTIC TO THEIR<br />SURROUNDINGS.</p>
              </div>
            </div>
            
            <div className={styles.aboutLeftGrid}>
              <img src="1-2.png" className={styles.aboutImg} />
              <div className={styles.statBlock}>
                <span className={styles.statNumber10}>10+</span>
                <span className={styles.statLabelY}>YEARS ON THE MARKET</span>
              </div>
              <img src="2-2.png" className={styles.aboutImg} />
              <img src="3-2.png" className={styles.aboutImg} />
            </div>

            <div className={styles.aboutRightGrid}>
              <img src="4-2.png" className={styles.aboutImg} />
              <img src="5.png" className={styles.aboutImg} />
              <div className={styles.statBlock}>
                <span className={styles.statNumber50}>50+</span>
                <span className={styles.statLabelP}>PEOPLE IN THE TEAM</span>
              </div>
              <div className={styles.aboutBottomText}>
                <p>WE BELIEVE GOOD ARCHITECTURE<br />SHOULD FEEL INTUITIVE AND<br />COMFORTABLE FROM DAY ONE THAT'S<br />WHY WE AVOID PASSING TRENDS<br />TO CREATE CALM, ELEGANT SPACES<br />THAT BLEND NATURALLY INTO THE CITY<br />AND STAND THE TEST OF TIME.</p>
                <div className={styles.aboutBtnWrapper}>
                  <a href="#book" className={styles.bookNowLink}>
                    <hr className={styles.arrowIcon}/>
                    <span className={styles.bookNowText}>BOOK NOW</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* ABOUT SECTION (MOBILE) */}
          <div className={styles.aboutMobile}>
            <div className={styles.aboutMobileHeader}>
              <h2 className={styles.sectionTitleMobile}>ABOUT IVORY</h2>
              <span className={styles.sectionNumberMobile}>/001</span>
            </div>

            <div className={styles.aboutMobileIntro}>
              <img src="1-2.png" className={styles.aboutMobileImg} />
              <div className={styles.aboutMobileTextTop}>
                <p>EVERY PROJECT<br />BEGINS WITH AN IN-DEPTH<br />ANALYSIS OF THE LOCATION, ITS<br />RHYTHM, LIGHT, AND CONTEXT.<br />THIS ALLOWS US TO DESIGN<br />RESIDENCES THAT FEEL<br />NATURAL, BALANCED, AND<br />AUTHENTIC TO<br />THEIR SURROUNDINGS.</p>
              </div>
            </div>

            <div className={styles.aboutMobileImagesRow}>
              <img src="4-2.png" className={styles.aboutMobileImg} />
              <img src="5.png" className={styles.aboutMobileImg} />
            </div>

            <div className={styles.aboutMobileStatsBlock}>
              <div className={styles.mobileStatsGrid}>
                <span className={styles.statMobileNumber10}>10+</span>
                <span className={styles.statMobileLabelY}>YEARS ON<br />THE MARKET</span>
                <span className={styles.statMobileNumber50}>50+</span>
                <span className={styles.statMobileLabelP}>PEOPLE IN<br />THE TEAM</span>
              </div>
              <img src="2-2.png" className={styles.aboutMobileImg} />
            </div>

            <div className={styles.aboutMobileConclusion}>
              <img src="3-2.png" className={styles.aboutMobileImg} />
              <p className={styles.aboutMobileTextBottom}>WE BELIEVE GOOD<br />ARCHITECTURE SHOULD FEEL<br />INTUITIVE AND COMFORTABLE<br />FROM DAY ONE. THAT'S WHY<br />WE AVOID PASSING TRENDS<br />TO CREATE CALM, ELEGANT<br />SPACES THAT BLEND<br />NATURALLY INTO THE CITY AND<br />STAND THE TEST OF TIME.</p>
            </div>

            <div className={styles.aboutMobileBtnBox}>
              <a href="#book" className={styles.mobileBookNowLink}>
                <hr className={styles.aboutMobileArrowIcon}/>
                <span className={styles.aboutMobileBookNowText}>BOOK NOW</span>
              </a>
            </div>
          </div>
        </section>


        {/* ================= СЕКЦІЯ: ADVANTAGES ================= */}
        <section id="advantages">
          {/* ADVANTAGES SECTION (DESKTOP) */}
          <div className={styles.advDesktop}>
            <div className={styles.advHeader}>
              <div className={styles.advTitles}>
                <span className={styles.advLabel}>IVORY ADVANTAGES</span>
                <h2 className={styles.advTitle}>ADVANTAGES</h2>
              </div>
              <div className={styles.advPaginationBox}>
                <span className={styles.advPagination}>
                  <span className={styles.advPaginationCurrent}>001/</span>002
                </span>
              </div>
            </div>

            <div className={styles.advGallery}>
              {advImages.map((src, index) => (
                <img 
                  key={src} 
                  src={src} 
                  className={`${styles.advImgItem} ${styles[`pos${index}`] || ''}`} 
                  alt={`Advantage slide ${index}`}
                />
              ))}
            </div>
            
            <div className={styles.advControls}>
              <button onClick={handlePrev} className={styles.sliderBtnPrev}>←</button>
              <button onClick={handleNext} className={styles.sliderBtnNext}>→</button>
            </div>

            <div className={styles.advDetailsBlock}>
              <div className={styles.advDetailsTop}>
                <p className={styles.advYear}>2026</p>
                <p className={styles.advMainText}>
                  SPACIOUS INTERIORS, PLENTY OF NATURAL LIGHT, AND <span className={styles.textGray}>CAREFULLY CHOSEN MATERIALS</span> COME TOGETHER TO CREATE HOMES THAT ARE <span className={styles.textGray}>EASY TO LIVE IN.</span> EVERYTHING IS DESIGNED WITH <span className={styles.textGray}>COMFORT AND BALANCE</span> IN MIND – SO THE SPACE FEELS CALM, PRIVATE, AND NATURALLY CONNECTED TO EVERYDAY LIFE.
                </p>
              </div>

              <div className={styles.advFooterInfo}>
                <p className={styles.advSubtextLeft}>LAYOUTS THAT FEEL<br/>OPEN, QUIET, AND WELL-<br/>BALANCED</p>
                <p className={styles.advSubtextCenter}>A LIVING SPACE THAT<br/>SUPPORTS YOUR DAILY<br/>RHYTHM</p>
                <div className={styles.advBtnWrapper}>
                  <button className={styles.viewAptsBtn}>
                    <span className={styles.btnDot}>•</span> VIEW APARTMENTS
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ADVANTAGES SECTION (MOBILE) */}
          <div className={styles.advMobile}>
            <div className={styles.advMobileIntro}>
              <h2 className={styles.advMobileHeading}>ADVANTAGES</h2>
              <p className={styles.advPaginationMobile}>
                <span className={styles.advPaginationCurrent}>001/</span>002
              </p>
            </div>
            
            <div className={styles.advMobileGallery}>
              {advImages.map((src, index) => (
                <img
                  key={src}
                  src={src}
                  className={`${styles.advMobileImgItem} ${styles[`posMob${index}`] || ''}`}
                  alt={`Mobile advantage slide ${index}`}
                />
              ))}
            </div>
            
            <div className={styles.advMobileControls}>
              <button onClick={handlePrev} className={styles.sliderBtnPrevMob}>←</button>
              <button onClick={handleNext} className={styles.sliderBtnNextMob}>→</button>
            </div>
            
            <div className={styles.advMobileDescBlock}>
              <p className={styles.advMobileMainText}>
                SPACIOUS INTERIORS, PLENTY OF NATURAL LIGHT, AND <span className={styles.textGray}>CAREFULLY CHOSEN MATERIALS</span> COME TOGETHER TO CREATE HOMES THAT ARE <span className={styles.textGray}>EASY TO LIVE IN.</span> EVERYTHING IS DESIGNED WITH <span className={styles.textGray}>COMFORT AND BALANCE</span> IN MIND – SO THE SPACE FEELS CALM, PRIVATE, AND NATURALLY CONNECTED TO EVERYDAY LIFE.
              </p>
            </div>
            
            <div className={styles.advMobileFooter}>
              <div className={styles.advMobileSubInfoTop}>
                <p className={styles.advMobileSubtext}>LAYOUTS THAT FEEL<br/>OPEN, QUIET, AND WELL-<br/>BALANCED</p>
                <p className={styles.advMobileYear}>2026</p>
              </div>
              <div className={styles.advMobileSubInfoBottom}>
                <p className={styles.advMobileSubtext}>A LIVING SPACE THAT<br/>SUPPORTS YOUR DAILY<br/>RHYTHM</p>
                <button className={styles.viewAptsBtnMobile}>
                  <span className={styles.btnDot}>•</span> VIEW APARTMENTS
                </button>
              </div>
            </div>
          </div> 
        </section>


        {/* ================= СЕКЦІЯ: APARTMENTS (PROJECTS) ================= */}
        <section id="apartments">
          {/* PROJECTS SECTION (DESKTOP) */}
          <div className={styles.projectsDesktop}>
            <img src="1.png" className={styles.projectsImgLeft} />
            <div className={styles.projectsLeftCol}>
              <p className={styles.projectsDescText}>EXPLORE THE ARCHITECTURE,<br />REDEFINING AESTHETICS.<br />RESIDENCES ELEGANT AND UNMATCHED<br />WITH OF YOUR LIVING.</p>
              <img src="2.png" className={styles.projectsImgInner} />
            </div>
            
            <div className={styles.projectsCenterCol}>
              <h2 className={styles.projectsExploreHeading}>EXPLORE<br />OUR</h2>
              <p className={styles.projectsLightText}>SEE HOW LIGHT, SPACE, AND<br />THOUGHTFUL DESIGN COME TOGETHER<br />TO SHAPE EVERYDAY COMFORT.</p>
            </div>
            
            <img src="3.png" className={styles.projectsImgCenter} />
            
            <div className={styles.projectsRightCol}>
              <p className={styles.projectsYearRow}>
                <span className={styles.projectsProjectName}>IVORY RESIDENCE</span>
                <span className={styles.projectsYearLabel}>2026</span>
              </p>
              <p className={styles.projectsVerticalLabel}>PROJECTS</p>
            </div>
            <img src="4.png" className={styles.projectsImgRight} />
          </div>

          {/* PROJECTS SECTION (MOBILE) */}
          <div className={styles.projectsMobile}>
            <div className={styles.projectsMobileBlockOne}>
              <img src="1.png" className={styles.projectsMobileImg} />
              <div className={styles.projectsMobileTitleBox}>
                <p className={styles.projectsMobileHeading}>EXPLORE<br />OUR<br />PROJECTS</p>
              </div>
            </div>
            
            <div className={styles.projectsMobileBlockTwo}>
              <div className={styles.projectsMobileTextBox}>
                <p className={styles.projectsMobileTextContent}>EXPLORE<br />THE ARCHITECTURE, INTE-<br />RIORS, AND DETAILS DESIGNED<br />FOR A QUIET, BALANCED WAY<br />OF YOUR LIVING.</p>
              </div>
              <img src="2.png" className={styles.projectsMobileImg} />
            </div>
            
            <div className={styles.projectsMobileBlockThree}>
              <img src="3.png" className={styles.projectsMobileImg} />
              <p className={styles.projectsMobileTextContent}>SEE HOW LIGHT, SPACE,<br />AND THOUGHTFUL DESIGN<br />COME TOGETHER TO SHAPE<br />EVERYDAY COMFORT.</p>
            </div>
            
            <div className={styles.projectsMobileBlockFour}>
              <img src="4.png" className={styles.projectsMobileImg} />
              <p className={styles.projectsMobileTextContent}>CAREFULLY CHOSEN<br />MATERIALS AND PROPORTIONS<br />ENSURE SPACES THAT FEEL<br />BALANCED, FUNCTIONAL,<br />AND TIMELESS.</p>
            </div>
          </div>
        </section>


        {/* ================= СЕКЦІЯ: CONTACTS ================= */}
        <section id="contacts">
          {/* Якір для кнопок "Book Now" */}
          <div id="book" style={{ position: 'relative', top: '-10vh' }}></div>

          {/* TYPOGRAPHY SECTION */}
          <div className={styles.typoSection}>
            <h2 className={styles.massiveHeadingText}>DISCOVER<br />IVORY<br />RESIDENCE</h2>
          </div>

          {/* CONTACT FORM (DESKTOP) */}
          <div className={styles.contactDesktop}>
            <div className={styles.contactLinksCol}>
              <div className={styles.contactLinkItem}>
                <a href="#" className={styles.processLink}>LEARN ABOUT THE PROCESS</a>
                <hr className={styles.contactDivider} />
              </div>
              <div className={styles.contactLinkItem}>
                <a href="#" className={styles.brochureLink}>DOWNLOAD BROCHURE</a>
                <hr className={styles.contactDivider} />
              </div>
            </div>
            
            <form className={styles.contactForm}>
              <div className={styles.formGrid}>
                <div className={styles.formColLeft}>
                  <p className={styles.inputLabel}>Your Name</p>
                  <input type="text" placeholder="Name" className={styles.inputField} />
                  
                  <p className={styles.inputLabel}>Phone Number</p>
                  <input type="text" placeholder="+38" className={styles.inputField} />
                </div>
                
                <div className={styles.formColRight}>
                  <p className={styles.inputLabel}>Your Email</p>
                  <input type="text" placeholder="Email" className={styles.inputField} />
                  
                  <p className={styles.inputLabel}>Interested In</p>
                  <input type="text" placeholder="Make A Choice" className={styles.inputField} />
                </div>
              </div>
              
              <div className={styles.formCommentRow}>
                <p className={styles.inputLabel}>Comment</p>
                <input type="text" placeholder="Message" className={styles.inputFieldComment} />
              </div>
              
              <div className={styles.submitBtnWrapper}>
                <button className={styles.submitBtn}>
                  <hr className={styles.btnDivider} />
                  <p className={styles.btnText}>REQUEST DETAILS</p>
                </button>
              </div>
            </form>
          </div>

          {/* CONTACT FORM (MOBILE) */}
          <div className={styles.contactMobile}>
            <div className={styles.contactMobileTitleBox}>
              <p className={styles.contactMobileHeading}>DISCO<br />VER<br />IVORY<br />RESID<br />ENCE</p>
            </div>
            
            <form className={styles.contactMobileForm}>
              <p className={styles.inputLabelMobile}>Your Name</p>
              <input placeholder="Name" className={styles.inputFieldMobile} />
              
              <p className={styles.inputLabelMobile}>Phone Number</p>
              <input placeholder="+38" className={styles.inputFieldMobile} />
              
              <p className={styles.inputLabelMobile}>Your Email</p>
              <input placeholder="Email" className={styles.inputFieldMobile} />
              
              <p className={styles.inputLabelMobile}>Interested In</p>
              <input placeholder="Make A Choice" className={styles.inputFieldMobile} />
              
              <p className={styles.inputLabelMobile}>Comment</p>
              <input placeholder="Message" className={styles.inputFieldMobile} />
              
              <button className={styles.submitBtnMobile}>
                <hr className={styles.btnDividerMobile} />
                <p className={styles.btnTextMobile}>REQUEST DETAILS</p>
              </button>
            </form>
          </div>
        </section>

        {/* ================= СЕКЦІЯ: БЛОК ДЕТАЛЕЙ ПЕРЕД ФУТЕРОМ ================= */}
        <section id="details">
          {/* DETAILS SECTION (DESKTOP) */}
          <div className={styles.detailsDesktop}>
            <div className={styles.detailsLeftInfo}>
              <h3 className={styles.detailsMainTitle}>REDENFINING MODERN<br />RESIDENTIAL<br />LIVING</h3>
              <p className={styles.detailsSubText}>IVORY</p>
              <h3 className={styles.detailsSecondaryTitle}>BUILD AROUND<br />COMFORT<br />AND SIMPLICITY</h3>
              <p className={styles.detailsSubText}>RESIDENCE</p>
            </div>
            
            <div className={styles.detailsRightVisual}>
              <p className={styles.detailsDescTop}>DESIGNED AROUND COMFORT,<br />LIGHT AND BALANCE</p>
              <p className={styles.detailsDescBottom}>COMFORT</p>
              <img src="photo.png" className={styles.detailsBuildingImg} />
            </div>
          </div>

          {/* DETAILS SECTION (MOBILE) */}
          <div className={styles.detailsMobile}>
            <div className={styles.detailsMobileLinksCol}>
              <div className={styles.detailsMobileLinkItem}>
                <a href="#" className={styles.mobileLinkText}>LEARN ABOUT THE PROCESS</a>
                <div className={styles.mobileLinkLine}></div>
              </div>
              <div className={styles.detailsMobileLinkItem}>
                <a href="#" className={styles.mobileLinkText}>DOWNLOAD BROCHURE</a>
                <div className={styles.mobileLinkLine}></div>
              </div>
            </div>
            
            <div className={styles.detailsMobileContent}>
              <div className={styles.detailsMobileTextCol}>
                <h3 className={styles.detailsMobileMainTitle}>
                  REDEFINING MODERN<br />
                  RESIDENTIAL LIVING <span className={styles.bulletPoint}>●</span> BUILD<br />
                  AROUND COMFORT<br />
                  AND SIMPLICITY
                </h3>
                <p className={styles.detailsMobileDesc}>
                  Designed Around Comfort,<br />
                  Light, And Balance
                </p>
              </div>
              <img src="photo.png" className={styles.detailsMobileBuildingImg} alt="Building details" />
            </div>
          </div>
        </section>
      </main>

      {/* ================= ФУТЕРИ ================= */}
      <footer className={styles.footerDesktop}>
        <div className={styles.footerTopBanner}>
          <p className={styles.footerTagline}>QUIET ARCHITECTURE FOR MODERN LIVING</p>
        </div>
        
        <div className={styles.footerContactsCol}>
          <p className={styles.footerContactLabel}>Write To Mail +</p>
          <h3 className={styles.footerContactDetails}>+38-067-000-000<br />INFO@IVORY.COM</h3>
          <p className={styles.footerContactLabel}>Write To Telegram +</p>
        </div>
        
        <div className={styles.footerInfoCol}>
          <p className={styles.footerCopyright}>Ivony Residence<br />All Right Reserved.</p>
          <p className={styles.footerAddress}><span>Address:</span><br />12 Stepana Bandery Ave,<br />Kyiv, Ukraine</p>
          <p className={styles.footerLegalLinks}>Privacy Policy<br />Terms & Conditions</p>
        </div>
        
        <div className={styles.footerLogoCol}>
          <p className={styles.footerCreditsInfo}>ARCHITECTURE AND DESIGN STUDIO BY</p>
          <h1 className={styles.footerMassiveLogo}>IVORY</h1>
        </div>
      </footer>

      <footer className={styles.footerMobile}>
        <div className={styles.footerMobileBanner}>
          <p className={styles.footerMobileTagline}>QUIET ARCHITECTURE FOR MODERN LIVING</p>
        </div>
        
        <div className={styles.footerMobileSocials}>
          <p className={styles.footerMobileSocialLink}>Write To Mail +</p>
          <p className={styles.footerMobileSocialLink}>Write To Telegram +</p>
        </div>
        
        <div className={styles.footerMobileMainContacts}>
          <h3 className={styles.footerMobilePhoneEmail}>+38-067-000-000<br />INFO@IVORY.COM</h3>
        </div>
        
        <div className={styles.footerMobileLegal}>
          <p className={styles.footerMobileCopyright}>Ivony Residence<br />All Right Reserved.</p>
          <p className={styles.footerMobilePolicyLinks}>Privacy Policy<br />Terms & Conditions</p>
        </div>
        
        <div className={styles.footerMobileAddressBox}>
          <p className={styles.footerMobileAddress}>Address:<br />12 Stepana Bandery Ave, Kyiv, Ukraine</p>
        </div>
        
        <div className={styles.footerMobileLogoBox}>
          <p className={styles.footerMobileCreditsInfo}>ARCHITECTURE AND DESIGN STUDIO BY</p>
          <h1 className={styles.footerMobileMassiveLogo}>IVORY</h1>
        </div>
      </footer>
    </div>
  );
}