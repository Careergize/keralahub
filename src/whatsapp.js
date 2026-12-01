export function whatsappUrl(message, number='919175599089'){
  const digits=number.replace(/\D/g,'');
  const recipient=digits==='918281302520'?'919175599089':digits;
  return 'https://wa.me/' + recipient + '?text=' + encodeURIComponent(message);
}

export function openWhatsAppEnquiry(title, fields){
  const lines = Array.from(fields)
    .filter(([, value])=>value.trim())
    .map(([label, value])=>label + ': ' + value.trim());
  window.location.assign(whatsappUrl([title, '', ...lines].join('\n')));
}
