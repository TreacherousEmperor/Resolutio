import LegalPage from '../components/LegalPage.jsx'

const SECTIONS = [
  { id: 'about-the-service', title: 'About the service', paragraphs: [
    'Resolutio is a free, non-commercial League of Legends stats website made as a school project. It shows public game data from the Riot Games API.',
  ] },
  { id: 'your-riot-api-key', title: 'Your Riot API key', paragraphs: [
    'To use Resolutio you must connect your own personal Riot API key. You are responsible for following the Riot Developer terms that come with your key.',
    'Your key is kept only in your browser. Development keys expire every 24 hours, so you may need to add a new one.',
  ] },
  { id: 'accounts', title: 'Accounts and claiming profiles', paragraphs: [
    'You can create an account to claim a League profile. You may only claim accounts that belong to you. We verify ownership by asking you to set a specific profile icon.',
    'We may remove a claim if we believe it was made by mistake or in bad faith.',
  ] },
  { id: 'acceptable-use', title: 'Acceptable use', paragraphs: [
    'Don’t use Resolutio to harass other players, scrape data in bulk, or get around Riot’s rate limits.',
  ] },
  { id: 'no-warranty', title: 'No warranty', paragraphs: [
    'Resolutio is provided "as is". Stats may be late, incomplete or wrong, and the site may go offline at any time.',
  ] },
  { id: 'changes', title: 'Changes', paragraphs: ['We may update these terms. The date at the top shows the latest version.'] },
]

function TermsPage() {
  return <LegalPage title="Terms of Service" sections={SECTIONS} />
}

export default TermsPage
