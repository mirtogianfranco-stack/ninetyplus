import React from 'react';
import { Composition, Still } from 'remotion';
import './index.css';
import { BrandCard } from './BrandCard';
import { MockupA, MockupB, MockupC } from './mockups/Mockups';
import { NP005Card, NP005_CARD_FRAMES } from './mockups/CardVideo';
import { NP006Card, NP006_CARD_FRAMES } from './mockups/CardVideo006';
import { NP007Card, NP007_CARD_FRAMES } from './mockups/CardVideo007';
import { NP008Card, NP008_CARD_FRAMES } from './mockups/CardVideo008';
import { NP009Card, NP009_CARD_FRAMES } from './mockups/CardVideo009';
import { NP010Card, NP010_CARD_FRAMES } from './mockups/CardVideo010';
import { NP011Card, NP011_CARD_FRAMES } from './mockups/CardVideo011';
import { NP012POTW, NP012_FRAMES } from './mockups/PickOfWeekend012';
import { NP013Card, NP013_CARD_FRAMES } from './mockups/CardVideo013';
import { NP014Card, NP014_CARD_FRAMES } from './mockups/CardVideo014';
import { NP015Clasico, NP015_FRAMES } from './mockups/Clasico015';
import { NP016Results, NP016_FRAMES } from './mockups/WeekendResults016';
import { NP017Card } from './cards/NP017';
import { spec as np017 } from './cards/np017';
import { NP018Card } from './cards/NP018';
import { spec as np018 } from './cards/np018';
import { NP099Preview } from './previews/NP099';
import { NP025Preview } from './previews/NP025';
import { StoryThumb } from './templates/StoryThumb';
import { VerticalStory } from './templates/VerticalStory';
import { spec as np030 } from './previews/np030';
import { spec as np034 } from './previews/np034';
import { spec as np036 } from './previews/np036';
import { spec as np042 } from './previews/np042';
import { PreviewTemplate } from './templates/PreviewTemplate';
import { spec as np025 } from './previews/np025';
import { spec as np099 } from './previews/np099';
import { previewFrames } from './templates/PreviewTemplate';
import { NP020Card } from './cards/NP020';
import { NP023Card } from './cards/NP023';
import { NP026Card } from './cards/NP026';
import { NP027Card } from './cards/NP027';
import { NP031Card } from './cards/NP031';
import { NP037Card } from './cards/NP037';
import { spec as np037 } from './cards/np037';
import { NP041Card } from './cards/NP041';
import { spec as np041 } from './cards/np041';
import { NP043Card } from './cards/NP043';
import { spec as np043 } from './cards/np043';
import { NP046Card } from './cards/NP046';
import { spec as np046 } from './cards/np046';
import { NP048Card } from './cards/NP048';
import { spec as np048 } from './cards/np048';
import { NP050Card } from './cards/NP050';
import { spec as np050 } from './cards/np050';
import { NP051Card } from './cards/NP051';
import { spec as np051 } from './cards/np051';
import { NP053Card } from './cards/NP053';
import { spec as np053 } from './cards/np053';
import { NP054Card } from './cards/NP054';
import { spec as np054 } from './cards/np054';
import { NP055Card } from './cards/NP055';
import { spec as np055 } from './cards/np055';
import { NP056Card } from './cards/NP056';
import { spec as np056 } from './cards/np056';
import { NP038Card } from './cards/NP038';
import { spec as np038 } from './cards/np038';
import { spec as np031 } from './cards/np031';
import { spec as np027 } from './cards/np027';
import { spec as np026 } from './cards/np026';
import { spec as np023 } from './cards/np023';
import { spec as np020 } from './cards/np020';
import { cardFrames } from './templates/CardTemplate';
import { spotlightFrames } from './templates/SpotlightTemplate';
import { resultsFrames } from './templates/ResultsTemplate';
import { XCard } from './templates/XCard';
import { XSpotlight } from './templates/XSpotlight';
import { XResults } from './templates/XResults';
import { NP012Spot } from './spotlights/NP012';
import { spec as np012s } from './spotlights/np012';
import { NP019Spot } from './spotlights/NP019';
import { NP028Spot } from './spotlights/NP028';
import { NP033Spot } from './spotlights/NP033';
import { NP039Spot } from './spotlights/NP039';
import { spec as np039 } from './spotlights/np039';
import { NP045Spot } from './spotlights/NP045';
import { spec as np045 } from './spotlights/np045';
import { NP052Spot } from './spotlights/NP052';
import { spec as np052 } from './spotlights/np052';
import { NP057Spot } from './spotlights/NP057';
import { spec as np057 } from './spotlights/np057';
import { NP059Card } from './cards/NP059';
import { spec as np059 } from './cards/np059';
import { NP060Spot } from './spotlights/NP060';
import { spec as np060 } from './spotlights/np060';
import { spec as np033 } from './spotlights/np033';
import { spec as np028 } from './spotlights/np028';
import { spec as np019 } from './spotlights/np019';
import { NP016Res } from './results/NP016';
import { spec as np016r } from './results/np016';
import { NP021Res } from './results/NP021';
import { NP022Res } from './results/NP022';
import { NP024Res } from './results/NP024';
import { NP029Res } from './results/NP029';
import { NP032Res } from './results/NP032';
import { NP035Res } from './results/NP035';
import { spec as np035 } from './results/np035';
import { NP040Res } from './results/NP040';
import { spec as np040 } from './results/np040';
import { NP044Res } from './results/NP044';
import { spec as np044 } from './results/np044';
import { NP047Res } from './results/NP047';
import { spec as np047 } from './results/np047';
import { NP049Res } from './results/NP049';
import { spec as np049 } from './results/np049';
import { NP058Res } from './results/NP058';
import { spec as np058 } from './results/np058';
import { spec as np032 } from './results/np032';
import { spec as np029 } from './results/np029';
import { spec as np024 } from './results/np024';
import { spec as np022 } from './results/np022';
import { spec as np021 } from './results/np021';
import { ProfileLogo } from './ProfileLogo';
import { XHeader } from './XHeader';
import { PicksVideo } from './picks/PicksVideo';
import type { PicksEdit } from './picks/types';
import { SkyStadiumThumb } from './thumbs/SkyStadiumThumb';
import { np000 } from './edits/np000';
import { np001 } from './edits/np001';
import { np002 } from './edits/np002';
import { np003 } from './edits/np003';
import { np004 } from './edits/np004';
import { np005 } from './edits/np005';
import { np006 } from './edits/np006';
import { ThumbnailNP001 } from './ThumbnailNP001';
import { ThumbnailNP002 } from './ThumbnailNP002';
import { ThumbnailNP003 } from './ThumbnailNP003';
import { ThumbnailNP004 } from './ThumbnailNP004';
import { ThumbnailNP005 } from './ThumbnailNP005';
import { ThumbnailNP006 } from './ThumbnailNP006';

// Every video: import its edit (src/edits/npNNN.ts) and add it here. Composition id = edit id (NP001).
const VIDEOS: PicksEdit[] = [np000, np001, np002, np003, np004, np005, np006];

export const ThumbnailDemo: React.FC = () => (
  <SkyStadiumThumb stoppage top='LIVERPOOL vs CHELSEA' bottom='LATE GOAL' player='brand/player.svg' leftLogo='brand/crest_home.svg' rightLogo='brand/crest_away.svg' />
);

export const RemotionRoot: React.FC = () => (
  <>
    {VIDEOS.map((e) => (
      <Composition key={e.id} id={e.id} component={PicksVideo} durationInFrames={Math.ceil(e.endSec * e.fps)} fps={e.fps} width={1080} height={1920} defaultProps={{ edit: e }} />
    ))}
    <Still id='ProfileLogo' component={ProfileLogo} width={1080} height={1080} />
    <Still id='XHeader' component={XHeader} width={1500} height={500} />
    <Composition id='NP005C' component={NP005Card} durationInFrames={NP005_CARD_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id='NP006C' component={NP006Card} durationInFrames={NP006_CARD_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id='NP007C' component={NP007Card} durationInFrames={NP007_CARD_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id='NP008C' component={NP008Card} durationInFrames={NP008_CARD_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id='NP009C' component={NP009Card} durationInFrames={NP009_CARD_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id='NP010C' component={NP010Card} durationInFrames={NP010_CARD_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id='NP011C' component={NP011Card} durationInFrames={NP011_CARD_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id='NP012P' component={NP012POTW} durationInFrames={NP012_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id='NP013C' component={NP013Card} durationInFrames={NP013_CARD_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id='NP014C' component={NP014Card} durationInFrames={NP014_CARD_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id='NP015K' component={NP015Clasico} durationInFrames={NP015_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id='NP016R' component={NP016Results} durationInFrames={NP016_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id='NP012T' component={NP012Spot} durationInFrames={spotlightFrames(np012s)} fps={30} width={1080} height={1920} />
    <Composition id='NP016T' component={NP016Res} durationInFrames={resultsFrames(np016r)} fps={30} width={1080} height={1920} />
    <Still id='NP017X' component={() => <XCard spec={np017} />} width={1200} height={675} />
    <Still id='NP017XT' component={() => <XCard spec={np017} tall />} width={1080} height={1350} />
    <Still id='NP021X' component={() => <XResults spec={np021} />} width={1200} height={675} />
    <Still id='NP021XT' component={() => <XResults spec={np021} tall />} width={1080} height={1350} />
    <Composition id='NP019' component={NP019Spot} durationInFrames={spotlightFrames(np019)} fps={30} width={1080} height={1920} />
    <Still id='NP019X' component={() => <XSpotlight spec={np019} />} width={1200} height={675} />
    <Still id='NP019XT' component={() => <XSpotlight spec={np019} tall />} width={1080} height={1350} />
    <Composition id='NP028' component={NP028Spot} durationInFrames={spotlightFrames(np028)} fps={30} width={1080} height={1920} />
    <Still id='NP028X' component={() => <XSpotlight spec={np028} />} width={1200} height={675} />
    <Still id='NP028XT' component={() => <XSpotlight spec={np028} tall />} width={1080} height={1350} />
    <Composition id='NP033' component={NP033Spot} durationInFrames={spotlightFrames(np033)} fps={30} width={1080} height={1920} />
    <Still id='NP033X' component={() => <XSpotlight spec={np033} />} width={1200} height={675} />
    <Still id='NP033XT' component={() => <XSpotlight spec={np033} tall />} width={1080} height={1350} />
    <Composition id='NP039' component={NP039Spot} durationInFrames={spotlightFrames(np039)} fps={30} width={1080} height={1920} />
    <Still id='NP039XT' component={() => <XSpotlight spec={np039} tall />} width={1080} height={1350} />
    <Composition id='NP045' component={NP045Spot} durationInFrames={spotlightFrames(np045)} fps={30} width={1080} height={1920} />
    <Still id='NP045XT' component={() => <XSpotlight spec={np045} tall />} width={1080} height={1350} />
    <Composition id='NP052' component={NP052Spot} durationInFrames={spotlightFrames(np052)} fps={30} width={1080} height={1920} />
    <Still id='NP052XT' component={() => <XSpotlight spec={np052} tall />} width={1080} height={1350} />
    <Composition id='NP057' component={NP057Spot} durationInFrames={spotlightFrames(np057)} fps={30} width={1080} height={1920} />
    <Still id='NP057XT' component={() => <XSpotlight spec={np057} tall />} width={1080} height={1350} />
    <Composition id='NP059' component={NP059Card} durationInFrames={cardFrames(np059)} fps={30} width={1080} height={1920} />
    <Still id='NP059XT' component={() => <XCard spec={np059} tall />} width={1080} height={1350} />
    <Composition id='NP060' component={NP060Spot} durationInFrames={spotlightFrames(np060)} fps={30} width={1080} height={1920} />
    <Still id='NP060XT' component={() => <XSpotlight spec={np060} tall />} width={1080} height={1350} />
    <Composition id='NP021' component={NP021Res} durationInFrames={resultsFrames(np021)} fps={30} width={1080} height={1920} />
    <Composition id='NP022' component={NP022Res} durationInFrames={resultsFrames(np022)} fps={30} width={1080} height={1920} />
    <Still id='NP022X0' component={() => <XResults spec={np022} card={0} tall />} width={1080} height={1350} />
    <Still id='NP022X1' component={() => <XResults spec={np022} card={1} tall />} width={1080} height={1350} />
    <Still id='NP022X2' component={() => <XResults spec={np022} card={2} tall />} width={1080} height={1350} />
    <Composition id='NP024' component={NP024Res} durationInFrames={resultsFrames(np024)} fps={30} width={1080} height={1920} />
    <Still id='NP024XT' component={() => <XResults spec={np024} tall />} width={1080} height={1350} />
    <Composition id='NP029' component={NP029Res} durationInFrames={resultsFrames(np029)} fps={30} width={1080} height={1920} />
    <Still id='NP029X0' component={() => <XResults spec={np029} card={0} tall />} width={1080} height={1350} />
    <Still id='NP029X1' component={() => <XResults spec={np029} card={1} tall />} width={1080} height={1350} />
    <Still id='NP029X2' component={() => <XResults spec={np029} card={2} tall />} width={1080} height={1350} />
    <Composition id='NP032' component={NP032Res} durationInFrames={resultsFrames(np032)} fps={30} width={1080} height={1920} />
    <Still id='NP032XT' component={() => <XResults spec={np032} tall />} width={1080} height={1350} />
    <Composition id='NP035' component={NP035Res} durationInFrames={resultsFrames(np035)} fps={30} width={1080} height={1920} />
    <Still id='NP035XT' component={() => <XResults spec={np035} tall />} width={1080} height={1350} />
    <Composition id='NP040' component={NP040Res} durationInFrames={resultsFrames(np040)} fps={30} width={1080} height={1920} />
    <Still id='NP040X0' component={() => <XResults spec={np040} card={0} tall />} width={1080} height={1350} />
    <Still id='NP040X1' component={() => <XResults spec={np040} card={1} tall />} width={1080} height={1350} />
    <Still id='NP040X2' component={() => <XResults spec={np040} card={2} tall />} width={1080} height={1350} />
    <Composition id='NP044' component={NP044Res} durationInFrames={resultsFrames(np044)} fps={30} width={1080} height={1920} />
    <Still id='NP044X0' component={() => <XResults spec={np044} card={0} tall />} width={1080} height={1350} />
    <Still id='NP044X1' component={() => <XResults spec={np044} card={1} tall />} width={1080} height={1350} />
    <Composition id='NP047' component={NP047Res} durationInFrames={resultsFrames(np047)} fps={30} width={1080} height={1920} />
    <Still id='NP047X0' component={() => <XResults spec={np047} card={0} tall />} width={1080} height={1350} />
    <Still id='NP047X1' component={() => <XResults spec={np047} card={1} tall />} width={1080} height={1350} />
    <Still id='NP047X2' component={() => <XResults spec={np047} card={2} tall />} width={1080} height={1350} />
    <Composition id='NP049' component={NP049Res} durationInFrames={resultsFrames(np049)} fps={30} width={1080} height={1920} />
    <Still id='NP049XT' component={() => <XResults spec={np049} tall />} width={1080} height={1350} />
    <Composition id='NP058' component={NP058Res} durationInFrames={resultsFrames(np058)} fps={30} width={1080} height={1920} />
    <Still id='NP058X0' component={() => <XResults spec={np058} card={0} tall />} width={1080} height={1350} />
    <Still id='NP058X1' component={() => <XResults spec={np058} card={1} tall />} width={1080} height={1350} />
    <Still id='NP058X2' component={() => <XResults spec={np058} card={2} tall />} width={1080} height={1350} />
    <Composition id='NP018' component={NP018Card} durationInFrames={cardFrames(np018)} fps={30} width={1080} height={1920} />
    <Still id='NP018X' component={() => <XCard spec={np018} />} width={1200} height={675} />
    <Still id='NP018XT' component={() => <XCard spec={np018} tall />} width={1080} height={1350} />
    <Composition id='NP099' component={NP099Preview} durationInFrames={previewFrames(np099)} fps={30} width={1920} height={1080} />
    <Composition id='NP025' component={NP025Preview} durationInFrames={previewFrames(np025)} fps={30} width={1920} height={1080} />
    <Still id='NP025T' component={() => <StoryThumb dir='np-025' crest='bha' lines={['ARE BRIGHTON', 'FOR REAL?']} stat='52%' statLabel='OF SHOTS ON TARGET SCORED · LEAGUE AVERAGE 32%' glow='rgba(0,87,184,0.9)' />} width={1280} height={720} />
    <Composition id='NP030' component={() => <PreviewTemplate spec={np030} />} durationInFrames={previewFrames(np030)} fps={30} width={1920} height={1080} />
    <Composition id='NP030V' component={() => <VerticalStory spec={np030} headline={['ARE BRIGHTON', 'FOR REAL?']} />} durationInFrames={previewFrames(np030)} fps={30} width={1080} height={1920} />
    <Still id='NP030T' component={() => <StoryThumb dir='np-030' crest='bha' lines={['ARE BRIGHTON', 'FOR REAL?']} stat='50%' statLabel='OF SHOTS ON TARGET SCORED · LEAGUE AVERAGE 32%' glow='rgba(0,87,184,0.9)' />} width={1280} height={720} />
    <Composition id='NP034' component={() => <PreviewTemplate spec={np034} />} durationInFrames={previewFrames(np034)} fps={30} width={1920} height={1080} />
    <Composition id='NP034V' component={() => <VerticalStory spec={np034} headline={['CAN POCH', 'FIX UNITED?']} />} durationInFrames={previewFrames(np034)} fps={30} width={1080} height={1920} />
    <Still id='NP034T' component={() => <StoryThumb dir='np-034' crest='mun' lines={['CAN POCH', 'FIX UNITED?']} stat='19.3' statLabel='SHOTS A GAME · MOST IN THE LEAGUE · STILL 18TH' glow='rgba(218,41,28,0.9)' />} width={1280} height={720} />
    <Composition id='NP036' component={() => <PreviewTemplate spec={np036} />} durationInFrames={previewFrames(np036)} fps={30} width={1920} height={1080} />
    <Composition id='NP036V' component={() => <VerticalStory spec={np036} headline={["WHAT'S WRONG", 'WITH CITY?']} />} durationInFrames={previewFrames(np036)} fps={30} width={1080} height={1920} />
    <Still id='NP036T' component={() => <StoryThumb dir='np-036' crest='mci' lines={["WHAT'S WRONG", 'WITH CITY?']} stat='12%' statLabel='OF SHOTS ON TARGET SCORED IN THE LAST 3 GAMES' glow='rgba(108,171,221,0.9)' />} width={1280} height={720} />
    <Composition id='NP042' component={() => <PreviewTemplate spec={np042} />} durationInFrames={previewFrames(np042)} fps={30} width={1920} height={1080} />
    <Composition id='NP042V' component={() => <VerticalStory spec={np042} headline={['HOW IS COMO', 'DOING THIS?']} />} durationInFrames={previewFrames(np042)} fps={30} width={1080} height={1920} />
    <Still id='NP042T' component={() => <StoryThumb dir='np-042' crest='com' lines={['HOW IS COMO', 'DOING THIS?']} stat='61.8%' statLabel='POSSESSION · THE MOST IN SERIE A' glow='rgba(0,90,170,0.9)' />} width={1280} height={720} />
    <Composition id='NP020' component={NP020Card} durationInFrames={cardFrames(np020)} fps={30} width={1080} height={1920} />
    <Still id='NP020X' component={() => <XCard spec={np020} />} width={1200} height={675} />
    <Still id='NP020XT' component={() => <XCard spec={np020} tall />} width={1080} height={1350} />
    <Composition id='NP023' component={NP023Card} durationInFrames={cardFrames(np023)} fps={30} width={1080} height={1920} />
    <Still id='NP023X' component={() => <XCard spec={np023} />} width={1200} height={675} />
    <Still id='NP023XT' component={() => <XCard spec={np023} tall />} width={1080} height={1350} />
    <Composition id='NP026' component={NP026Card} durationInFrames={cardFrames(np026)} fps={30} width={1080} height={1920} />
    <Still id='NP026X' component={() => <XCard spec={np026} />} width={1200} height={675} />
    <Still id='NP026XT' component={() => <XCard spec={np026} tall />} width={1080} height={1350} />
    <Composition id='NP027' component={NP027Card} durationInFrames={cardFrames(np027)} fps={30} width={1080} height={1920} />
    <Still id='NP027X' component={() => <XCard spec={np027} />} width={1200} height={675} />
    <Still id='NP027XT' component={() => <XCard spec={np027} tall />} width={1080} height={1350} />
    <Composition id='NP031' component={NP031Card} durationInFrames={cardFrames(np031)} fps={30} width={1080} height={1920} />
    <Still id='NP031X' component={() => <XCard spec={np031} />} width={1200} height={675} />
    <Still id='NP031XT' component={() => <XCard spec={np031} tall />} width={1080} height={1350} />
    <Composition id='NP037' component={NP037Card} durationInFrames={cardFrames(np037)} fps={30} width={1080} height={1920} />
    <Still id='NP037XT' component={() => <XCard spec={np037} tall />} width={1080} height={1350} />
    <Composition id='NP041' component={NP041Card} durationInFrames={cardFrames(np041)} fps={30} width={1080} height={1920} />
    <Still id='NP041XT' component={() => <XCard spec={np041} tall />} width={1080} height={1350} />
    <Composition id='NP043' component={NP043Card} durationInFrames={cardFrames(np043)} fps={30} width={1080} height={1920} />
    <Still id='NP043XT' component={() => <XCard spec={np043} tall />} width={1080} height={1350} />
    <Composition id='NP046' component={NP046Card} durationInFrames={cardFrames(np046)} fps={30} width={1080} height={1920} />
    <Still id='NP046XT' component={() => <XCard spec={np046} tall />} width={1080} height={1350} />
    <Composition id='NP048' component={NP048Card} durationInFrames={cardFrames(np048)} fps={30} width={1080} height={1920} />
    <Still id='NP048XT' component={() => <XCard spec={np048} tall />} width={1080} height={1350} />
    <Composition id='NP050' component={NP050Card} durationInFrames={cardFrames(np050)} fps={30} width={1080} height={1920} />
    <Still id='NP050XT' component={() => <XCard spec={np050} tall />} width={1080} height={1350} />
    <Composition id='NP051' component={NP051Card} durationInFrames={cardFrames(np051)} fps={30} width={1080} height={1920} />
    <Still id='NP051XT' component={() => <XCard spec={np051} tall />} width={1080} height={1350} />
    <Composition id='NP053' component={NP053Card} durationInFrames={cardFrames(np053)} fps={30} width={1080} height={1920} />
    <Still id='NP053XT' component={() => <XCard spec={np053} tall />} width={1080} height={1350} />
    <Composition id='NP054' component={NP054Card} durationInFrames={cardFrames(np054)} fps={30} width={1080} height={1920} />
    <Composition id='NP055' component={NP055Card} durationInFrames={cardFrames(np055)} fps={30} width={1080} height={1920} />
    <Still id='NP055XT' component={() => <XCard spec={np055} tall />} width={1080} height={1350} />
    <Composition id='NP056' component={NP056Card} durationInFrames={cardFrames(np056)} fps={30} width={1080} height={1920} />
    <Still id='NP056XT' component={() => <XCard spec={np056} tall />} width={1080} height={1350} />
    <Composition id='NP038' component={NP038Card} durationInFrames={cardFrames(np038)} fps={30} width={1080} height={1920} />
    <Still id='NP038XT' component={() => <XCard spec={np038} tall />} width={1080} height={1350} />
    <Composition id='NP017' component={NP017Card} durationInFrames={cardFrames(np017)} fps={30} width={1080} height={1920} />
    <Still id='MockupA' component={MockupA} width={1080} height={1920} />
    <Still id='MockupB' component={MockupB} width={1080} height={1920} />
    <Still id='MockupC' component={MockupC} width={1080} height={1920} />
    <Still id='BrandCard' component={BrandCard} width={1080} height={1920} />
    <Still id='ThumbnailNP001' component={ThumbnailNP001} width={1080} height={1920} />
    <Still id='ThumbnailNP002' component={ThumbnailNP002} width={1080} height={1920} />
    <Still id='ThumbnailNP003' component={ThumbnailNP003} width={1080} height={1920} />
    <Still id='ThumbnailNP004' component={ThumbnailNP004} width={1080} height={1920} />
    <Still id='ThumbnailNP005' component={ThumbnailNP005} width={1080} height={1920} />
    <Still id='ThumbnailNP006' component={ThumbnailNP006} width={1080} height={1920} />
    <Still id='ThumbnailDemo' component={ThumbnailDemo} width={1080} height={1920} />
  </>
);
