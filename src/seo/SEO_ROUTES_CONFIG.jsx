/**
 * SEO Routes Configuration
 *
 * This file provides the complete route mapping for all 100 SEO pages.
 * Import these routes into App.jsx and add them to your router.
 *
 * Usage in App.jsx:
 * import { SEO_ROUTES } from './seo/SEO_ROUTES_CONFIG';
 *
 * Then add to your router:
 * <Routes>
 *   {SEO_ROUTES.map(route => (
 *     <Route key={route.path} path={route.path} element={<route.component />} />
 *   ))}
 * </Routes>
 */

// Import all service pages (23)
import { CeramicCoatingPune } from './services/CeramicCoatingPune';
import { CeramicCoatingBikesPune } from './services/CeramicCoatingBikesPune';
import { GrapheneCoatingPune } from './services/GrapheneCoatingPune';
import { PpfPaintProtectionFilmPune } from './services/PpfPaintProtectionFilmPune';
import { DeepInteriorCarCleaningPune } from './services/DeepInteriorCarCleaningPune';
import { FoamWashCarDetailingPune } from './services/FoamWashCarDetailingPune';
import { FullCarDetailingPackagePune } from './services/FullCarDetailingPackagePune';
import { SilverDetailingPackagePune } from './services/SilverDetailingPackagePune';
import { GoldDetailingPackagePune } from './services/GoldDetailingPackagePune';
import { PlatinumDetailingPackagePune } from './services/PlatinumDetailingPackagePune';
import { NewCarProtectionPackagePune } from './services/NewCarProtectionPackagePune';
import { MonsoonCarProtectionPune } from './education/MonsoonCarProtectionPune';
import { WindshieldGlassCoatingPune } from './services/WindshieldGlassCoatingPune';
import { HeadlightRestorationPune } from './services/HeadlightRestorationPune';
import { EngineBayCleaningPune } from './services/EngineBayCleaningPune';
import { UnderbodyRustProtectionPune } from './services/UnderbodyRustProtectionPune';
import { CarAcCleaningPune } from './services/CarAcCleaningPune';
import { PaintCorrectionPune } from './services/PaintCorrectionPune';
import { CarOdourRemovalPune } from './services/CarOdourRemovalPune';
import { PreSaleCarDetailingPune } from './services/PreSaleCarDetailingPune';
import { FleetCorporateDetailingPune } from './services/FleetCorporateDetailingPune';
import { LuxurySuvDetailingPune } from './services/LuxurySuvDetailingPune';
import { DoorstepCarDetailingPune } from './services/DoorstepCarDetailingPune';
import { BikeDetailingPune } from './services/BikeDetailingPune';

// Import all car model pages (31)
import { HyundaiCretaCeramicCoatingPune } from './models/HyundaiCretaCeramicCoatingPune';
import { KiaSeltosPpfDetailingPune } from './models/KiaSeltosPpfDetailingPune';
import { MahindraXuv700CeramicCoatingPune } from './models/MahindraXuv700CeramicCoatingPune';
import { TataNexonDetailingPune } from './models/TataNexonDetailingPune';
import { ToyotaInnovaHycrossDetailingPune } from './models/ToyotaInnovaHycrossDetailingPune';
import { MahindraScorpioNDetailingPune } from './models/MahindraScorpioNDetailingPune';
import { TataHarrierDetailingPune } from './models/TataHarrierDetailingPune';
import { MarutiGrandVitaraDetailingPune } from './models/MarutiGrandVitaraDetailingPune';
import { HondaCityDetailingPune } from './models/HondaCityDetailingPune';
import { VwTaigunDetailingPune } from './models/VwTaigunDetailingPune';
import { SkodaKushaqDetailingPune } from './models/SkodaKushaqDetailingPune';
import { ToyotaFortunerDetailingPune } from './models/ToyotaFortunerDetailingPune';
import { MahindraTharRoxxDetailingPune } from './models/MahindraTharRoxxDetailingPune';
import { MgHectorDetailingPune } from './models/MgHectorDetailingPune';
import { JeepCompassDetailingPune } from './models/JeepCompassDetailingPune';
import { HyundaiTucsonDetailingPune } from './models/HyundaiTucsonDetailingPune';
import { BmwDetailingPune } from './models/BmwDetailingPune';
import { MercedesBenzDetailingPune } from './models/MercedesBenzDetailingPune';
import { AudiDetailingPune } from './models/AudiDetailingPune';
import { RangeRoverDetailingPune } from './models/RangeRoverDetailingPune';
import { TataSierraDetailingPune } from './models/TataSierraDetailingPune';
import { MahindraXuv3xoDetailingPune } from './models/MahindraXuv3xoDetailingPune';
import { KiaCarensDetailingPune } from './models/KiaCarensDetailingPune';
import { HyundaiAlcazarDetailingPune } from './models/HyundaiAlcazarDetailingPune';
import { ToyotaCamryVellfireDetailingPune } from './models/ToyotaCamryVellfireDetailingPune';
import { MarutiFronxDetailingPune } from './models/MarutiFronxDetailingPune';
import { TataNexonEvDetailingPune } from './models/TataNexonEvDetailingPune';
import { SupercarDetailingPune } from './models/SupercarDetailingPune';
import { RoyalEnfieldKtmDetailingPune } from './models/RoyalEnfieldKtmDetailingPune';
import { VolvoDetailingPune } from './models/VolvoDetailingPune';

// Import all area pages (20)
import { CarDetailingKharadiPune } from './areas/CarDetailingKharadiPune';
import { CeramicCoatingVimanNagarPune } from './areas/CeramicCoatingVimanNagarPune';
import { CarDetailingHadapsarPune } from './areas/CarDetailingHadapsarPune';
import { PpfDetailingKalyaniNagarPune } from './areas/PpfDetailingKalyaniNagarPune';
import { CarDetailingKoregaonParkPune } from './areas/CarDetailingKoregaonParkPune';
import { GrapheneCoatingWagholiPune } from './areas/GrapheneCoatingWagholiPune';
import { CarDetailingMundhwaPune } from './areas/CarDetailingMundhwaPune';
import { CeramicCoatingMagarpattaPune } from './areas/CeramicCoatingMagarpattaPune';
import { CarDetailingLohegaonPune } from './areas/CarDetailingLohegaonPune';
import { CarDetailingDhanoriPune } from './areas/CarDetailingDhanoriPune';
import { CarDetailingKeshavNagarPune } from './areas/CarDetailingKeshavNagarPune';
import { PpfDetailingWadgaonSheriPune } from './areas/PpfDetailingWadgaonSheriPune';
import { CarDetailingManjriPune } from './areas/CarDetailingManjriPune';
import { CarDetailingWanwadiPune } from './areas/CarDetailingWanwadiPune';
import { CarDetailingGhorpadiPune } from './areas/CarDetailingGhorpadiPune';
import { CarDetailingYerwadaPune } from './areas/CarDetailingYerwadaPune';
import { CarDetailingAmanoraPune } from './areas/CarDetailingAmanoraPune';
import { CarDetailingVishrantwadiPune } from './areas/CarDetailingVishrantwadiPune';
import { CarDetailingNagarRoadPune } from './areas/CarDetailingNagarRoadPune';
import { PpfDetailingPhursungiPune } from './areas/PpfDetailingPhursungiPune';

// Import all brand/product pages (11)
import { CarproCquartzCeramicCoatingPune } from './brands/CarproCquartzCeramicCoatingPune';
import { CarproHydro2ReviewIndia } from './brands/CarproHydro2ReviewIndia';
import { CarproEraserPaintPrepIndia } from './brands/CarproEraserPaintPrepIndia';
import { StekDynoshieldPpfPune } from './brands/StekDynoshieldPpfPune';
import { StekDynomattePpfPune } from './brands/StekDynomattePpfPune';
import { StekVs3mPpfIndia } from './brands/StekVs3mPpfIndia';
import { KnightSkinPpfPune } from './brands/KnightSkinPpfPune';
import { KnightSkinVsStekPpf } from './brands/KnightSkinVsStekPpf';
import { DetailmaxProductsPune } from './brands/DetailmaxProductsPune';
import { BestCeramicCoatingBrandsIndia } from './brands/BestCeramicCoatingBrandsIndia';
import { CarproPerlTyreTrimIndia } from './brands/CarproPerlTyreTrimIndia';

// Import all education pages (15)
import { CompoundingPolishingPune } from './education/CompoundingPolishingPune';
import { CeramicVsGrapheneCoatingPune } from './education/CeramicVsGrapheneCoatingPune';
import { GrapheneVsCeramicCoatingIndia } from './education/GrapheneVsCeramicCoatingIndia';
import { WhatIsCeramicCoatingIndia } from './education/WhatIsCeramicCoatingIndia';
import { WhatIsGrapheneCoatingIndia } from './education/WhatIsGrapheneCoatingIndia';
import { CeramicCoatingVsPpfIndia } from './education/CeramicCoatingVsPpfIndia';
import { CeramicCoatingCostPune2025 } from './education/CeramicCoatingCostPune2025';
import { PpfCostPune } from './education/PpfCostPune';
import { CarProtectionMonsoonPune } from './education/CarProtectionMonsoonPune';
import { WhatIsPaintCompoundingIndia } from './education/WhatIsPaintCompoundingIndia';
import { IsCeramicCoatingWorthItIndia } from './education/IsCeramicCoatingWorthItIndia';
import { MaintainCeramicCoatedCarIndia } from './education/MaintainCeramicCoatedCarIndia';
import { AutomaticVsHandWashIndia } from './education/AutomaticVsHandWashIndia';
import { RemoveWaterSpotsCarPaintPune } from './education/RemoveWaterSpotsCarPaintPune';
import { NewCarDetailingGuideIndia } from './education/NewCarDetailingGuideIndia';
import { CarDetailingResaleValueIndia } from './education/CarDetailingResaleValueIndia';

/**
 * Complete route configuration - all 100 routes
 * Each route maps a URL path to a React component
 *
 * Categories:
 * - Service pages: 23
 * - Car model pages: 31
 * - Area pages: 20
 * - Brand/product pages: 11
 * - Education pages: 15
 * Total: 100 routes
 */
export const SEO_ROUTES = [
  // Service pages (23)
  { path: '/ceramic-coating-pune', component: CeramicCoatingPune },
  { path: '/ceramic-coating-bikes-pune', component: CeramicCoatingBikesPune },
  { path: '/graphene-coating-pune', component: GrapheneCoatingPune },
  { path: '/ppf-paint-protection-film-pune', component: PpfPaintProtectionFilmPune },
  { path: '/deep-interior-car-cleaning-pune', component: DeepInteriorCarCleaningPune },
  { path: '/foam-wash-car-detailing-pune', component: FoamWashCarDetailingPune },
  { path: '/full-car-detailing-package-pune', component: FullCarDetailingPackagePune },
  { path: '/silver-detailing-package-pune', component: SilverDetailingPackagePune },
  { path: '/gold-detailing-package-pune', component: GoldDetailingPackagePune },
  { path: '/platinum-detailing-package-pune', component: PlatinumDetailingPackagePune },
  { path: '/new-car-protection-package-pune', component: NewCarProtectionPackagePune },
  { path: '/monsoon-car-protection-pune', component: MonsoonCarProtectionPune },
  { path: '/windshield-glass-coating-pune', component: WindshieldGlassCoatingPune },
  { path: '/headlight-restoration-pune', component: HeadlightRestorationPune },
  { path: '/engine-bay-cleaning-pune', component: EngineBayCleaningPune },
  { path: '/underbody-rust-protection-pune', component: UnderbodyRustProtectionPune },
  { path: '/car-ac-cleaning-pune', component: CarAcCleaningPune },
  { path: '/paint-correction-pune', component: PaintCorrectionPune },
  { path: '/car-odour-removal-pune', component: CarOdourRemovalPune },
  { path: '/pre-sale-car-detailing-pune', component: PreSaleCarDetailingPune },
  { path: '/fleet-corporate-detailing-pune', component: FleetCorporateDetailingPune },
  { path: '/luxury-suv-detailing-pune', component: LuxurySuvDetailingPune },
  { path: '/doorstep-car-detailing-pune', component: DoorstepCarDetailingPune },
  { path: '/bike-detailing-pune', component: BikeDetailingPune },

  // Car model pages (31)
  { path: '/hyundai-creta-ceramic-coating-pune', component: HyundaiCretaCeramicCoatingPune },
  { path: '/kia-seltos-ppf-detailing-pune', component: KiaSeltosPpfDetailingPune },
  { path: '/mahindra-xuv700-ceramic-coating-pune', component: MahindraXuv700CeramicCoatingPune },
  { path: '/tata-nexon-detailing-pune', component: TataNexonDetailingPune },
  { path: '/toyota-innova-hycross-detailing-pune', component: ToyotaInnovaHycrossDetailingPune },
  { path: '/mahindra-scorpio-n-detailing-pune', component: MahindraScorpioNDetailingPune },
  { path: '/tata-harrier-detailing-pune', component: TataHarrierDetailingPune },
  { path: '/maruti-grand-vitara-detailing-pune', component: MarutiGrandVitaraDetailingPune },
  { path: '/honda-city-detailing-pune', component: HondaCityDetailingPune },
  { path: '/vw-taigun-detailing-pune', component: VwTaigunDetailingPune },
  { path: '/skoda-kushaq-detailing-pune', component: SkodaKushaqDetailingPune },
  { path: '/toyota-fortuner-detailing-pune', component: ToyotaFortunerDetailingPune },
  { path: '/mahindra-thar-roxx-detailing-pune', component: MahindraTharRoxxDetailingPune },
  { path: '/mg-hector-detailing-pune', component: MgHectorDetailingPune },
  { path: '/jeep-compass-detailing-pune', component: JeepCompassDetailingPune },
  { path: '/hyundai-tucson-detailing-pune', component: HyundaiTucsonDetailingPune },
  { path: '/bmw-detailing-pune', component: BmwDetailingPune },
  { path: '/mercedes-benz-detailing-pune', component: MercedesBenzDetailingPune },
  { path: '/audi-detailing-pune', component: AudiDetailingPune },
  { path: '/range-rover-detailing-pune', component: RangeRoverDetailingPune },
  { path: '/tata-sierra-detailing-pune', component: TataSierraDetailingPune },
  { path: '/mahindra-xuv3xo-detailing-pune', component: MahindraXuv3xoDetailingPune },
  { path: '/kia-carens-detailing-pune', component: KiaCarensDetailingPune },
  { path: '/hyundai-alcazar-detailing-pune', component: HyundaiAlcazarDetailingPune },
  { path: '/toyota-camry-vellfire-detailing-pune', component: ToyotaCamryVellfireDetailingPune },
  { path: '/maruti-fronx-detailing-pune', component: MarutiFronxDetailingPune },
  { path: '/tata-nexon-ev-detailing-pune', component: TataNexonEvDetailingPune },
  { path: '/supercar-detailing-pune', component: SupercarDetailingPune },
  { path: '/royal-enfield-ktm-detailing-pune', component: RoyalEnfieldKtmDetailingPune },
  { path: '/volvo-detailing-pune', component: VolvoDetailingPune },

  // Area pages (20)
  { path: '/car-detailing-kharadi-pune', component: CarDetailingKharadiPune },
  { path: '/ceramic-coating-viman-nagar-pune', component: CeramicCoatingVimanNagarPune },
  { path: '/car-detailing-hadapsar-pune', component: CarDetailingHadapsarPune },
  { path: '/ppf-detailing-kalyani-nagar-pune', component: PpfDetailingKalyaniNagarPune },
  { path: '/car-detailing-koregaon-park-pune', component: CarDetailingKoregaonParkPune },
  { path: '/graphene-coating-wagholi-pune', component: GrapheneCoatingWagholiPune },
  { path: '/car-detailing-mundhwa-pune', component: CarDetailingMundhwaPune },
  { path: '/ceramic-coating-magarpatta-pune', component: CeramicCoatingMagarpattaPune },
  { path: '/car-detailing-lohegaon-pune', component: CarDetailingLohegaonPune },
  { path: '/car-detailing-dhanori-pune', component: CarDetailingDhanoriPune },
  { path: '/car-detailing-keshav-nagar-pune', component: CarDetailingKeshavNagarPune },
  { path: '/ppf-detailing-wadgaon-sheri-pune', component: PpfDetailingWadgaonSheriPune },
  { path: '/car-detailing-manjri-pune', component: CarDetailingManjriPune },
  { path: '/car-detailing-wanwadi-pune', component: CarDetailingWanwadiPune },
  { path: '/car-detailing-ghorpadi-pune', component: CarDetailingGhorpadiPune },
  { path: '/car-detailing-yerwada-pune', component: CarDetailingYerwadaPune },
  { path: '/car-detailing-amanora-pune', component: CarDetailingAmanoraPune },
  { path: '/car-detailing-vishrantwadi-pune', component: CarDetailingVishrantwadiPune },
  { path: '/car-detailing-nagar-road-pune', component: CarDetailingNagarRoadPune },
  { path: '/ppf-detailing-phursungi-pune', component: PpfDetailingPhursungiPune },

  // Brand/product pages (11)
  { path: '/carpro-cquartz-ceramic-coating-pune', component: CarproCquartzCeramicCoatingPune },
  { path: '/carpro-hydro2-review-india', component: CarproHydro2ReviewIndia },
  { path: '/carpro-eraser-paint-prep-india', component: CarproEraserPaintPrepIndia },
  { path: '/stek-dynoshield-ppf-pune', component: StekDynoshieldPpfPune },
  { path: '/stek-dynomatte-ppf-pune', component: StekDynomattePpfPune },
  { path: '/stek-vs-3m-ppf-india', component: StekVs3mPpfIndia },
  { path: '/knight-skin-ppf-pune', component: KnightSkinPpfPune },
  { path: '/knight-skin-vs-stek-ppf', component: KnightSkinVsStekPpf },
  { path: '/detailmax-products-pune', component: DetailmaxProductsPune },
  { path: '/best-ceramic-coating-brands-india', component: BestCeramicCoatingBrandsIndia },
  { path: '/carpro-perl-tyre-trim-india', component: CarproPerlTyreTrimIndia },

  // Education pages (15)
  { path: '/compounding-polishing-pune', component: CompoundingPolishingPune },
  { path: '/ceramic-vs-graphene-coating-pune', component: CeramicVsGrapheneCoatingPune },
  { path: '/graphene-vs-ceramic-coating-india', component: GrapheneVsCeramicCoatingIndia },
  { path: '/what-is-ceramic-coating-india', component: WhatIsCeramicCoatingIndia },
  { path: '/what-is-graphene-coating-india', component: WhatIsGrapheneCoatingIndia },
  { path: '/ceramic-coating-vs-ppf-india', component: CeramicCoatingVsPpfIndia },
  { path: '/ceramic-coating-cost-pune-2025', component: CeramicCoatingCostPune2025 },
  { path: '/ppf-cost-pune', component: PpfCostPune },
  { path: '/car-protection-monsoon-pune', component: CarProtectionMonsoonPune },
  { path: '/what-is-paint-compounding-india', component: WhatIsPaintCompoundingIndia },
  { path: '/is-ceramic-coating-worth-it-india', component: IsCeramicCoatingWorthItIndia },
  { path: '/maintain-ceramic-coated-car-india', component: MaintainCeramicCoatedCarIndia },
  { path: '/automatic-vs-hand-wash-india', component: AutomaticVsHandWashIndia },
  { path: '/remove-water-spots-car-paint-pune', component: RemoveWaterSpotsCarPaintPune },
  { path: '/new-car-detailing-guide-india', component: NewCarDetailingGuideIndia },
  { path: '/car-detailing-resale-value-india', component: CarDetailingResaleValueIndia },
];

export default SEO_ROUTES;
