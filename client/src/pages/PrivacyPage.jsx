import LegalPage from '../components/LegalPage.jsx'

const SECTIONS = [
  { id: 'what-we-store', title: 'What we store', paragraphs: [
    'Riot API key: stored only in your browser (local storage). Our server passes it to Riot with each request and never saves it.',
    'Account: your email address and a hashed password, if you sign up.',
    'Claimed profile: the Riot ID and PUUID of a League account you verify.',
  ] },
  { id: 'data-from-riot', title: 'Data from Riot', paragraphs: [
    'When you search, the app requests public game data (rank, mastery, match history) from the Riot Games API using your key. Search results may be cached briefly to save requests.',
  ] },
  { id: 'cookies', title: 'Cookies', paragraphs: ['We use one cookie to keep you logged in. There are no ads and no tracking cookies.'] },
  { id: 'sharing', title: 'Sharing', paragraphs: ['We don’t sell or share your data. It is only used to run the site.'] },
  { id: 'deleting', title: 'Deleting your data', paragraphs: [
    'You can delete your account at any time in settings. This removes your email, password and claimed profile. Clearing your browser data removes your API key.',
  ] },
  { id: 'contact', title: 'Contact', paragraphs: ['Questions about privacy? Contact us at [contact email].'] },
]

function PrivacyPage() {
  return <LegalPage title="Privacy Policy" sections={SECTIONS} />
}

export default PrivacyPage
