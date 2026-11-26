import React, { useMemo, useState } from 'react';
import {
  Avatar,
  Box,
  Fab,
  IconButton,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
} from '@mui/material';
import { Chat, Close, Send, SmartToy } from '@mui/icons-material';

const languages = {
  en: {
    name: 'English',
    welcome: 'Hello! I can help with flights, hotels, packages, bookings, and payments. What would you like to know?',
    placeholder: 'Type your message…',
    title: 'Travel Assistant',
    send: 'Send',
    greeting: 'Hello! How can I help with your trip today?',
    flights: 'To find flights, open Flights from the menu and enter your route and travel dates.',
    hotels: 'Browse available stays on the Hotels page. Enter your destination and dates to search.',
    packages: 'Explore destinations and curated trips on the Packages page.',
    bookings: 'Sign in and open My Bookings to review your reservations or their status.',
    payment: 'For payment help, check your booking details and payment status in My Bookings. Never share card details in chat.',
    fallback: 'I can help with flights, hotels, travel packages, bookings, and payments. Try asking about one of these topics.',
  },
  kn: {
    name: 'ಕನ್ನಡ',
    welcome: 'ನಮಸ್ಕಾರ! ವಿಮಾನ, ಹೋಟೆಲ್, ಪ್ರವಾಸ ಪ್ಯಾಕೇಜ್, ಬುಕಿಂಗ್ ಮತ್ತು ಪಾವತಿಗಳ ಬಗ್ಗೆ ಸಹಾಯ ಮಾಡುತ್ತೇನೆ. ನಿಮಗೆ ಏನು ತಿಳಿಯಬೇಕು?',
    placeholder: 'ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಬರೆಯಿರಿ…', title: 'ಪ್ರಯಾಣ ಸಹಾಯಕ', send: 'ಕಳುಹಿಸಿ',
    greeting: 'ನಮಸ್ಕಾರ! ನಿಮ್ಮ ಪ್ರಯಾಣಕ್ಕೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?',
    flights: 'ವಿಮಾನಗಳಿಗಾಗಿ ಮೆನುವಿನಲ್ಲಿ ವಿಮಾನ ಆಯ್ಕೆಮಾಡಿ, ಪ್ರಯಾಣದ ಸ್ಥಳ ಮತ್ತು ದಿನಾಂಕಗಳನ್ನು ನಮೂದಿಸಿ.',
    hotels: 'ಹೋಟೆಲ್ ಹುಡುಕಲು ಹೋಟೆಲ್ ಪುಟದಲ್ಲಿ ಗಮ್ಯಸ್ಥಾನ ಮತ್ತು ದಿನಾಂಕಗಳನ್ನು ನಮೂದಿಸಿ.',
    packages: 'ಪ್ಯಾಕೇಜ್ ಪುಟದಲ್ಲಿ ಗಮ್ಯಸ್ಥಾನಗಳು ಮತ್ತು ಪ್ರವಾಸ ಪ್ಯಾಕೇಜ್‌ಗಳನ್ನು ನೋಡಿ.',
    bookings: 'ಲಾಗಿನ್ ಮಾಡಿ ಮತ್ತು ನಿಮ್ಮ ಬುಕಿಂಗ್‌ಗಳ ವಿವರ ಅಥವಾ ಸ್ಥಿತಿಗಾಗಿ ನನ್ನ ಬುಕಿಂಗ್‌ಗಳನ್ನು ತೆರೆಯಿರಿ.',
    payment: 'ಪಾವತಿ ಸಹಾಯಕ್ಕಾಗಿ ನನ್ನ ಬುಕಿಂಗ್‌ಗಳಲ್ಲಿ ವಿವರ ಮತ್ತು ಪಾವತಿ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ. ಕಾರ್ಡ್ ವಿವರಗಳನ್ನು ಚಾಟ್‌ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.',
    fallback: 'ವಿಮಾನ, ಹೋಟೆಲ್, ಪ್ರವಾಸ ಪ್ಯಾಕೇಜ್, ಬುಕಿಂಗ್ ಮತ್ತು ಪಾವತಿಗಳ ಬಗ್ಗೆ ಸಹಾಯ ಮಾಡಬಹುದು. ಈ ವಿಷಯಗಳಲ್ಲಿ ಕೇಳಿ.',
  },
  hi: {
    name: 'हिन्दी',
    welcome: 'नमस्ते! मैं उड़ान, होटल, पैकेज, बुकिंग और भुगतान में मदद कर सकता हूँ। आप क्या जानना चाहेंगे?',
    placeholder: 'अपना संदेश लिखें…', title: 'यात्रा सहायक', send: 'भेजें',
    greeting: 'नमस्ते! आज आपकी यात्रा में कैसे मदद करूँ?',
    flights: 'उड़ान खोजने के लिए मेनू में उड़ान चुनें और अपना मार्ग व यात्रा की तारीखें दर्ज करें।',
    hotels: 'होटल खोजने के लिए होटल पेज पर अपना गंतव्य और तारीखें दर्ज करें।',
    packages: 'पैकेज पेज पर गंतव्य और चुनिंदा यात्रा पैकेज देखें।',
    bookings: 'साइन इन करके मेरी बुकिंग खोलें और अपनी बुकिंग या उसकी स्थिति देखें।',
    payment: 'भुगतान सहायता के लिए मेरी बुकिंग में विवरण और भुगतान स्थिति देखें। कार्ड की जानकारी चैट में साझा न करें।',
    fallback: 'मैं उड़ान, होटल, यात्रा पैकेज, बुकिंग और भुगतान में मदद कर सकता हूँ। इनमें से किसी विषय पर पूछें।',
  },
  ta: {
    name: 'தமிழ்',
    welcome: 'வணக்கம்! விமானம், ஹோட்டல், பயணத் தொகுப்புகள், முன்பதிவுகள் மற்றும் கட்டணங்களில் உதவுகிறேன். என்ன தெரிந்துகொள்ள விரும்புகிறீர்கள்?',
    placeholder: 'உங்கள் செய்தியை உள்ளிடவும்…', title: 'பயண உதவியாளர்', send: 'அனுப்பு',
    greeting: 'வணக்கம்! உங்கள் பயணத்திற்கு எப்படி உதவலாம்?',
    flights: 'விமானங்களைத் தேட, மெனுவில் விமானங்கள் என்பதைத் தேர்ந்தெடுத்து வழித்தடம் மற்றும் தேதிகளை உள்ளிடவும்.',
    hotels: 'ஹோட்டல்களைத் தேட ஹோட்டல் பக்கத்தில் உங்கள் இடம் மற்றும் தேதிகளை உள்ளிடவும்.',
    packages: 'தொகுப்புகள் பக்கத்தில் இடங்களையும் தேர்ந்தெடுக்கப்பட்ட பயணத் தொகுப்புகளையும் பார்க்கவும்.',
    bookings: 'உள்நுழைந்து எனது முன்பதிவுகள் பக்கத்தில் உங்கள் முன்பதிவு விவரங்களையும் நிலையையும் பார்க்கவும்.',
    payment: 'கட்டண உதவிக்கு எனது முன்பதிவுகளில் கட்டண நிலையைக் காணவும். அட்டை விவரங்களை அரட்டையில் பகிர வேண்டாம்.',
    fallback: 'விமானம், ஹோட்டல், பயணத் தொகுப்புகள், முன்பதிவுகள் மற்றும் கட்டணங்களில் உதவ முடியும். இவற்றில் ஒன்றைப் பற்றிக் கேளுங்கள்.',
  },
  te: {
    name: 'తెలుగు',
    welcome: 'నమస్కారం! విమానాలు, హోటళ్లు, ప్రయాణ ప్యాకేజీలు, బుకింగ్‌లు, చెల్లింపుల గురించి సహాయం చేస్తాను. మీకు ఏమి తెలుసుకోవాలి?',
    placeholder: 'మీ సందేశాన్ని టైప్ చేయండి…', title: 'ప్రయాణ సహాయకుడు', send: 'పంపండి',
    greeting: 'నమస్కారం! మీ ప్రయాణానికి ఎలా సహాయం చేయగలను?',
    flights: 'విమానాల కోసం మెనూలో విమానాలు ఎంచుకుని మీ మార్గం, ప్రయాణ తేదీలను నమోదు చేయండి.',
    hotels: 'హోటళ్ల కోసం హోటల్స్ పేజీలో గమ్యస్థానం, తేదీలను నమోదు చేయండి.',
    packages: 'ప్యాకేజీల పేజీలో గమ్యస్థానాలు, ఎంపిక చేసిన ప్రయాణ ప్యాకేజీలను చూడండి.',
    bookings: 'సైన్ ఇన్ చేసి నా బుకింగ్‌లు తెరిచి మీ రిజర్వేషన్‌లు లేదా వాటి స్థితిని చూడండి.',
    payment: 'చెల్లింపు సహాయం కోసం నా బుకింగ్‌లలో వివరాలు, చెల్లింపు స్థితిని చూడండి. కార్డ్ వివరాలను చాట్‌లో పంచుకోవద్దు.',
    fallback: 'విమానాలు, హోటళ్లు, ప్రయాణ ప్యాకేజీలు, బుకింగ్‌లు, చెల్లింపుల గురించి సహాయం చేయగలను. వీటిలో ఒకదాని గురించి అడగండి.',
  },
  ml: {
    name: 'മലയാളം',
    welcome: 'നമസ്കാരം! വിമാനങ്ങൾ, ഹോട്ടലുകൾ, യാത്രാ പാക്കേജുകൾ, ബുക്കിങ്ങുകൾ, പേയ്‌മെന്റുകൾ എന്നിവയിൽ സഹായിക്കാം. എന്താണ് അറിയേണ്ടത്?',
    placeholder: 'നിങ്ങളുടെ സന്ദേശം എഴുതുക…', title: 'യാത്രാ സഹായി', send: 'അയയ്ക്കുക',
    greeting: 'നമസ്കാരം! നിങ്ങളുടെ യാത്രയിൽ എങ്ങനെ സഹായിക്കാം?',
    flights: 'വിമാനങ്ങൾ തിരയാൻ മെനുവിൽ വിമാനങ്ങൾ തിരഞ്ഞെടുത്ത് യാത്രാമാർഗവും തീയതികളും നൽകുക.',
    hotels: 'ഹോട്ടലുകൾക്കായി ഹോട്ടൽ പേജിൽ ലക്ഷ്യസ്ഥാനവും തീയതികളും നൽകുക.',
    packages: 'പാക്കേജുകൾ പേജിൽ ലക്ഷ്യസ്ഥാനങ്ങളും തിരഞ്ഞെടുത്ത യാത്രാ പാക്കേജുകളും കാണുക.',
    bookings: 'സൈൻ ഇൻ ചെയ്ത് എന്റെ ബുക്കിങ്ങുകൾ തുറന്ന് റിസർവേഷനുകളും അവയുടെ നിലയും പരിശോധിക്കുക.',
    payment: 'പേയ്‌മെന്റ് സഹായത്തിന് എന്റെ ബുക്കിങ്ങുകളിൽ പേയ്‌മെന്റ് നില പരിശോധിക്കുക. കാർഡ് വിവരങ്ങൾ ചാറ്റിൽ പങ്കിടരുത്.',
    fallback: 'വിമാനങ്ങൾ, ഹോട്ടലുകൾ, യാത്രാ പാക്കേജുകൾ, ബുക്കിങ്ങുകൾ, പേയ്‌മെന്റുകൾ എന്നിവയിൽ സഹായിക്കാം. ഇവയിൽ ഒന്നിനെക്കുറിച്ച് ചോദിക്കൂ.',
  },
  mr: {
    name: 'मराठी',
    welcome: 'नमस्कार! मी फ्लाइट, हॉटेल, प्रवास पॅकेज, बुकिंग आणि पेमेंटमध्ये मदत करू शकतो. तुम्हाला काय जाणून घ्यायचे आहे?',
    placeholder: 'तुमचा संदेश लिहा…', title: 'प्रवास सहाय्यक', send: 'पाठवा',
    greeting: 'नमस्कार! तुमच्या प्रवासासाठी कशी मदत करू?',
    flights: 'फ्लाइट शोधण्यासाठी मेनूमधून फ्लाइट्स निवडा आणि प्रवासाचा मार्ग व तारखा भरा.',
    hotels: 'हॉटेल शोधण्यासाठी हॉटेल्स पेजवर तुमचे ठिकाण आणि तारखा भरा.',
    packages: 'पॅकेजेस पेजवर ठिकाणे आणि निवडक प्रवास पॅकेजेस पाहा.',
    bookings: 'साइन इन करून माझी बुकिंग्ज उघडा आणि तुमची आरक्षणे किंवा त्यांची स्थिती पाहा.',
    payment: 'पेमेंटसाठी माझी बुकिंग्जमध्ये पेमेंटची स्थिती तपासा. कार्डची माहिती चॅटमध्ये शेअर करू नका.',
    fallback: 'मी फ्लाइट, हॉटेल, प्रवास पॅकेज, बुकिंग आणि पेमेंटमध्ये मदत करू शकतो. यापैकी ��खाद्या विषयाबद्दल विचारा.',
  },
};

const keywords = {
  en: {
    greeting: ['hello', 'hi', 'hey'], flights: ['flight', 'flights', 'airplane'], hotels: ['hotel', 'hotels', 'stay', 'room'],
    packages: ['package', 'packages', 'destination', 'tour'], bookings: ['booking', 'bookings', 'reservation', 'status', 'cancel'],
    payment: ['payment', 'pay', 'refund', 'card'],
  },
  kn: {
    greeting: ['ನಮಸ್ಕಾರ', 'ಹಲೋ'], flights: ['ವಿಮಾನ', 'ಫ್ಲೈಟ್'], hotels: ['ಹೋಟೆಲ್', 'ವಾಸ'], packages: ['ಪ್ಯಾಕೇಜ್', 'ಗಮ್ಯಸ್ಥಾನ'],
    bookings: ['ಬುಕಿಂಗ್', 'ಮೀಸಲಾತಿ', 'ಸ್ಥಿತಿ', 'ರದ್ದು'], payment: ['ಪಾವತಿ', 'ಹಣ', 'ಮರುಪಾವತಿ'],
  },
  hi: {
    greeting: ['नमस्ते', 'नमस्कार', 'हेलो'], flights: ['उड़ान', 'फ्लाइट', 'हवाई'], hotels: ['होटल', 'ठहर'], packages: ['पैकेज', 'गंतव्य', 'यात्रा'],
    bookings: ['बुकिंग', 'आरक्षण', 'स्थिति', 'रद्द'], payment: ['भुगतान', 'पेमेंट', 'रिफंड'],
  },
  ta: {
    greeting: ['வணக்கம்', 'ஹலோ'], flights: ['விமான', 'விமானம்'], hotels: ['ஹோட்டல்', 'தங்க'], packages: ['தொகுப்பு', 'பயணத் தொகுப்பு'],
    bookings: ['முன்பதிவு', 'பதிவு', 'நிலை', 'ரத்து'], payment: ['கட்டணம்', 'பணம்', 'திரும்ப'],
  },
  te: {
    greeting: ['నమస్కారం', 'హలో'], flights: ['విమాన', 'ఫ్లైట్'], hotels: ['హోటల్', 'బస'], packages: ['ప్యాకేజీ', 'ప్యాకేజీలు', 'గమ్యస్థానం'],
    bookings: ['బుకింగ్', 'రిజర్వేషన్', 'స్థితి', 'రద్దు'], payment: ['చెల్లింపు', 'డబ్బు', 'రిఫండ్'],
  },
  ml: {
    greeting: ['നമസ്കാരം', 'ഹലോ'], flights: ['വിമാനം', 'വിമാനങ്ങൾ'], hotels: ['ഹോട്ടൽ', 'താമസം'], packages: ['പാക്കേജ്', 'ലക്ഷ്യസ്ഥാനം'],
    bookings: ['ബുക്കിങ്', 'ബുക്കിംഗ്', 'റിസർവേഷൻ', 'നില', 'റദ്ദ്'], payment: ['പേയ്‌മെന്റ്', 'പണം', 'റീഫണ്ട്'],
  },
  mr: {
    greeting: ['नमस्कार', 'नमस्ते', 'हॅलो'], flights: ['फ्लाइट', 'विमान'], hotels: ['हॉटेल', 'मुक्काम'], packages: ['पॅकेज', 'ठिकाण', 'प्रवास'],
    bookings: ['बुकिंग', 'आरक्षण', 'स्थिती', 'रद्द'], payment: ['पेमेंट', 'पैसे', 'परतावा'],
  },
};

function getReply(message, language) {
  const text = message.toLocaleLowerCase();
  const terms = keywords[language];
  const order = ['greeting', 'flights', 'hotels', 'packages', 'bookings', 'payment'];
  const match = order.find(intent => terms[intent].some(term => text.includes(term)));
  return languages[language][match || 'fallback'];
}

export default function TravelChatbot() {
  const [language, setLanguage] = useState('en');
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const copy = languages[language];

  const chatMessages = useMemo(() => {
    const welcome = { id: 'welcome', from: 'bot', text: copy.welcome };
    return [welcome, ...messages];
  }, [copy.welcome, messages]);

  const sendMessage = event => {
    event?.preventDefault();
    const text = input.trim();
    if (!text) return;
    setMessages(current => [
      ...current,
      { id: `${Date.now()}-user`, from: 'user', text },
      { id: `${Date.now()}-bot`, from: 'bot', text: getReply(text, language) },
    ]);
    setInput('');
  };

  return (
    <>
      {open && (
        <Paper
          elevation={12}
          sx={{
            position: 'fixed', right: { xs: 12, sm: 24 }, bottom: { xs: 82, sm: 96 },
            zIndex: theme => theme.zIndex.modal + 1, width: { xs: 'calc(100vw - 24px)', sm: 360 },
            maxWidth: 420, height: { xs: 'min(70vh, 560px)', sm: 500 }, display: 'flex', flexDirection: 'column',
            overflow: 'hidden', borderRadius: 3,
          }}
        >
          <Box sx={{ px: 2, py: 1.5, color: 'white', bgcolor: '#1F4E79', display: 'flex', alignItems: 'center', gap: 1 }}>
            <Avatar sx={{ bgcolor: '#F39C12', width: 34, height: 34 }}><SmartToy fontSize="small" /></Avatar>
            <Typography variant="subtitle1" fontWeight={700} sx={{ flexGrow: 1 }}>{copy.title}</Typography>
            <Select
              value={language}
              onChange={event => setLanguage(event.target.value)}
              variant="standard"
              disableUnderline
              aria-label="Chatbot language"
              sx={{ color: 'white', maxWidth: 108, fontSize: 13, '& .MuiSvgIcon-root': { color: 'white' } }}
            >
              {Object.entries(languages).map(([code, details]) => (
                <MenuItem key={code} value={code}>{details.name}</MenuItem>
              ))}
            </Select>
            <IconButton aria-label="Close chat" onClick={() => setOpen(false)} size="small" sx={{ color: 'white' }}><Close /></IconButton>
          </Box>

          <Box role="log" aria-live="polite" sx={{ flex: 1, overflowY: 'auto', p: 2, bgcolor: '#f5f7fa', display: 'flex', flexDirection: 'column', gap: 1.25 }}>
            {chatMessages.map(message => (
              <Box key={message.id} sx={{ alignSelf: message.from === 'user' ? 'flex-end' : 'flex-start', maxWidth: '88%' }}>
                <Paper elevation={0} sx={{ p: 1.25, borderRadius: 2, bgcolor: message.from === 'user' ? '#1F4E79' : 'white', color: message.from === 'user' ? 'white' : 'text.primary' }}>
                  <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{message.text}</Typography>
                </Paper>
              </Box>
            ))}
          </Box>

          <Box component="form" onSubmit={sendMessage} sx={{ display: 'flex', gap: 1, p: 1.25, borderTop: '1px solid', borderColor: 'divider' }}>
            <TextField
              fullWidth size="small" value={input} onChange={event => setInput(event.target.value)}
              placeholder={copy.placeholder} inputProps={{ 'aria-label': copy.placeholder }}
            />
            <IconButton type="submit" aria-label={copy.send} color="primary" disabled={!input.trim()}>
              <Send />
            </IconButton>
          </Box>
        </Paper>
      )}
      <Fab
        color="primary" aria-label={open ? 'Close travel assistant' : 'Open travel assistant'}
        onClick={() => setOpen(value => !value)}
        sx={{ position: 'fixed', right: { xs: 16, sm: 24 }, bottom: { xs: 16, sm: 24 }, zIndex: theme => theme.zIndex.modal + 1, bgcolor: '#1F4E79', '&:hover': { bgcolor: '#163a5a' } }}
      >
        {open ? <Close /> : <Chat />}
      </Fab>
    </>
  );
}
