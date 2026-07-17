const Logs = () => {
  const getOrdinal = (n) => {
    if (n > 3 && n < 21) return 'th';
    switch (n % 10) {
      case 1:  return "st";
      case 2:  return "nd";
      case 3:  return "rd";
      default: return "th";
    }
  };

  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  
  const events = [
    { num: '00', title: 'The Beginning', date: 'January 20, 2024' }
  ];

  let motmotCount = 1;

  for (let i = 1; i <= 30; i++) {
    let currentMonth = (0 + i) % 12;
    let currentYear = 2024 + Math.floor((0 + i) / 12);
    
    // Skip the 8 months gap from August 2024 to March 2025
    if ((currentYear === 2024 && currentMonth >= 7) || (currentYear === 2025 && currentMonth <= 2)) {
      continue;
    }
    
    let title = `Happy ${motmotCount}${getOrdinal(motmotCount)} Motmot`;
    if (motmotCount === 12) title = "Happy 1st Anniversary! 💖";
    if (motmotCount === 22) title = "Happy 22nd Motmot! (Today) 🎉";
    
    let numStr = motmotCount < 10 ? `0${motmotCount}` : `${motmotCount}`;
    
    events.push({
      num: numStr,
      title: title,
      date: `${months[currentMonth]} 20, ${currentYear}`
    });

    motmotCount++;
  }

  return (
    <div className="flex flex-col gap-6 py-4 px-2 max-h-[350px] overflow-y-auto custom-scrollbar">
      {events.map((event, index) => (
        <div key={index} className="flex items-start gap-4 shrink-0">
          <div className="flex items-center gap-3 mt-2">
            <div className="w-6 h-[1px] bg-white/30 shrink-0"></div>
            <span className="text-white/40 text-sm font-mono shrink-0">{event.num}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-white/90 text-lg font-medium tracking-wide">{event.title}</span>
            <span className="text-white/50 text-sm font-light mt-1 lora">{event.date}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Logs
