import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Trophy, Star, Globe, Moon, Info, X } from 'lucide-react';

// --- DATA: 2026 Events Database ---
const eventsData = [
    // --- JANUARY ---
    { date: '2026-01-01', title: "New Year's Day", category: 'holiday', description: 'First day of the Gregorian year.' },
    { date: '2026-01-06', title: 'Epiphany', category: 'religion', description: 'Christian feast day.' },
    { date: '2026-01-19', title: 'Martin Luther King Jr. Day', category: 'holiday', description: 'USA federal holiday.' },
    { date: '2026-01-26', title: 'Australia Day', category: 'holiday', description: 'National day of Australia.' },
    { date: '2026-01-28', title: 'Data Privacy Day', category: 'observance', description: 'Global awareness campaign.' },

    // --- FEBRUARY ---
    { date: '2026-02-01', title: 'Super Bowl LX', category: 'sports', description: 'Levi’s Stadium, Santa Clara, CA. (Projected Date)' },
    { date: '2026-02-06', title: 'Winter Olympics Opening Ceremony', category: 'sports', description: 'Milan-Cortina 2026 Winter Olympic Games begin.' },
    { date: '2026-02-14', title: "Valentine's Day", category: 'observance', description: 'Festival of romantic love.' },
    { date: '2026-02-15', title: 'Maha Shivaratri', category: 'religion', description: 'Hindu festival celebrating Lord Shiva.' },
    { date: '2026-02-16', title: "Presidents' Day", category: 'holiday', description: 'USA federal holiday.' },
    { date: '2026-02-17', title: 'Chinese New Year', category: 'holiday', description: 'Year of the Horse (Fire Horse).' },
    { date: '2026-02-17', title: 'Mardi Gras', category: 'holiday', description: 'Fat Tuesday, end of Carnival season.' },
    { date: '2026-02-18', title: 'Ash Wednesday', category: 'religion', description: 'Start of Lent in Western Christianity.' },
    { date: '2026-02-18', title: 'Ramadan Begins', category: 'religion', description: 'Start of Islamic holy month of fasting (Subject to moon sighting).' },
    { date: '2026-02-22', title: 'Winter Olympics Closing Ceremony', category: 'sports', description: 'Conclusion of the 2026 Winter Games.' },

    // --- MARCH ---
    { date: '2026-03-06', title: 'Winter Paralympics Begin', category: 'sports', description: 'Milan-Cortina 2026 Paralympic Games.' },
    { date: '2026-03-08', title: "International Women's Day", category: 'observance', description: 'Celebrating women’s achievements.' },
    { date: '2026-03-10', title: '150th Anniv. of the Telephone', category: 'anniversary', description: 'Alexander Graham Bell’s first successful call in 1876.' },
    { date: '2026-03-17', title: "St. Patrick's Day", category: 'holiday', description: 'Cultural and religious celebration.' },
    { date: '2026-03-19', title: 'Eid al-Fitr', category: 'religion', description: 'Festival of Breaking the Fast (End of Ramadan, tentative).' },
    { date: '2026-03-20', title: 'Spring Equinox', category: 'observance', description: 'First day of Spring in the Northern Hemisphere.' },
    { date: '2026-03-26', title: 'Rama Navami', category: 'religion', description: 'Hindu festival celebrating birth of Lord Rama.' },
    { date: '2026-03-29', title: 'Palm Sunday', category: 'religion', description: 'Christian feast falling on the Sunday before Easter.' },

    // --- APRIL ---
    { date: '2026-04-01', title: 'Passover Begins', category: 'religion', description: 'Jewish holiday commemorating liberation from Egypt.' },
    { date: '2026-04-03', title: 'Good Friday', category: 'religion', description: 'Christian holiday commemorating the crucifixion.' },
    { date: '2026-04-05', title: 'Easter Sunday', category: 'religion', description: 'Christian festival celebrating the resurrection.' },
    { date: '2026-04-12', title: 'Orthodox Easter', category: 'religion', description: 'Pascha in the Eastern Orthodox Church.' },
    { date: '2026-04-22', title: 'Earth Day', category: 'observance', description: 'Support for environmental protection.' },

    // --- MAY ---
    { date: '2026-05-01', title: 'Labor Day / May Day', category: 'holiday', description: 'Celebration of laborers and the working classes.' },
    { date: '2026-05-10', title: "Mother's Day", category: 'observance', description: 'Honoring mothers (USA/International).' },
    { date: '2026-05-25', title: 'Memorial Day', category: 'holiday', description: 'USA federal holiday honoring fallen military personnel.' },
    { date: '2026-05-27', title: 'Eid al-Adha', category: 'religion', description: 'Festival of Sacrifice (Tentative date).' },
    { date: '2026-05-31', title: 'Vesak (Buddha Day)', category: 'religion', description: 'Celebrating birth, enlightenment, and death of Buddha.' },

    // --- JUNE ---
    { date: '2026-06-01', title: 'Marilyn Monroe 100th Birthday', category: 'anniversary', description: 'Centenary of the Hollywood icon.' },
    { date: '2026-06-11', title: 'FIFA World Cup 2026 Begins', category: 'sports', description: 'Kickoff of the tournament hosted by Canada, Mexico, and USA.' },
    { date: '2026-06-19', title: 'Juneteenth', category: 'holiday', description: 'USA federal holiday commemorating the end of slavery.' },
    { date: '2026-06-21', title: 'Summer Solstice', category: 'observance', description: 'Longest day of the year in the Northern Hemisphere.' },
    { date: '2026-06-21', title: "Father's Day", category: 'observance', description: 'Honoring fathers (USA/UK).' },

    // --- JULY ---
    { date: '2026-07-01', title: 'Canada Day', category: 'holiday', description: 'National day of Canada.' },
    { date: '2026-07-04', title: 'USA Semiquincentennial (250th)', category: 'anniversary', description: '250th Anniversary of the signing of the Declaration of Independence.' },
    { date: '2026-07-14', title: 'Bastille Day', category: 'holiday', description: 'French National Day.' },
    { date: '2026-07-19', title: 'FIFA World Cup Final', category: 'sports', description: 'Championship match at MetLife Stadium, NJ.' },
    { date: '2026-07-23', title: 'Commonwealth Games Begin', category: 'sports', description: 'Opening ceremony in Glasgow, Scotland.' },

    // --- AUGUST ---
    { date: '2026-08-12', title: 'Total Solar Eclipse', category: 'observance', description: 'Visible in Greenland, Iceland, and Spain.' },
    { date: '2026-08-15', title: 'Assumption of Mary', category: 'religion', description: 'Catholic feast day.' },
    { date: '2026-08-26', title: 'Raksha Bandhan', category: 'religion', description: 'Hindu festival celebrating the brother-sister bond.' },

    // --- SEPTEMBER ---
    { date: '2026-09-04', title: 'Krishna Janmashtami', category: 'religion', description: 'Hindu festival celebrating the birth of Krishna.' },
    { date: '2026-09-07', title: 'Labor Day (USA)', category: 'holiday', description: 'USA federal holiday.' },
    { date: '2026-09-12', title: 'Rosh Hashanah Begins', category: 'religion', description: 'Jewish New Year (Year 5787).' },
    { date: '2026-09-21', title: 'Yom Kippur', category: 'religion', description: 'Day of Atonement (Jewish).' },
    { date: '2026-09-22', title: 'Autumn Equinox', category: 'observance', description: 'First day of Fall in the Northern Hemisphere.' },

    // --- OCTOBER ---
    { date: '2026-10-12', title: 'Indigenous Peoples’ Day', category: 'holiday', description: 'Honoring Native American history.' },
    { date: '2026-10-31', title: 'Halloween', category: 'observance', description: 'All Hallows’ Eve.' },

    // --- NOVEMBER ---
    { date: '2026-11-01', title: 'All Saints’ Day', category: 'religion', description: 'Christian solemnity.' },
    { date: '2026-11-03', title: 'US Midterm Elections', category: 'observance', description: 'General elections in the United States.' },
    { date: '2026-11-08', title: 'Diwali', category: 'religion', description: 'Hindu Festival of Lights.' },
    { date: '2026-11-11', title: 'Veterans Day / Remembrance Day', category: 'holiday', description: 'Honoring military veterans.' },
    { date: '2026-11-26', title: 'Thanksgiving Day', category: 'holiday', description: 'USA harvest festival.' },

    // --- DECEMBER ---
    { date: '2026-12-05', title: 'Hanukkah Begins', category: 'religion', description: 'Jewish Festival of Lights (starts evening of the 4th).' },
    { date: '2026-12-21', title: 'Winter Solstice', category: 'observance', description: 'Shortest day of the year in Northern Hemisphere.' },
    { date: '2026-12-25', title: 'Christmas Day', category: 'holiday', description: 'Christian celebration of the birth of Jesus.' },
    { date: '2026-12-26', title: 'Boxing Day / Kwanzaa', category: 'holiday', description: 'Holiday in UK/Commonwealth; Start of Kwanzaa.' },
];

// --- HELPERS ---

const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

const categoryColors = {
    holiday: 'bg-red-500 text-white',
    sports: 'bg-blue-500 text-white',
    religion: 'bg-purple-500 text-white',
    observance: 'bg-green-500 text-white',
    anniversary: 'bg-yellow-500 text-white',
};

const categoryLabels = {
    all: 'All Events',
    holiday: 'Holidays',
    sports: 'Sports',
    religion: 'Religious',
    observance: 'Observances',
    anniversary: 'Anniversaries',
};

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

// --- COMPONENTS ---

const EventDetailModal = ({ date, events, onClose }) => {
    if (!date) return null;

    const dateObj = new Date(date);
    const fullDate = dateObj.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden transform transition-all">
                <div className="bg-indigo-600 p-4 flex justify-between items-center text-white">
                    <h3 className="text-xl font-bold">{fullDate}</h3>
                    <button onClick={onClose} className="hover:bg-indigo-700 p-1 rounded-full transition">
                        <X size={24} />
                    </button>
                </div>
                <div className="p-6 space-y-4">
                    {events.length > 0 ? (
                        events.map((evt, idx) => (
                            <div key={idx} className="border-b border-gray-100 last:border-0 pb-3 last:pb-0">
                                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-semibold uppercase tracking-wide ${categoryColors[evt.category]}`}>
                    {evt.category}
                  </span>
                                </div>
                                <h4 className="text-lg font-bold text-gray-800">{evt.title}</h4>
                                <p className="text-gray-600 text-sm mt-1">{evt.description}</p>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-8 text-gray-400">
                            <p>No major events listed for this date.</p>
                        </div>
                    )}
                </div>
                <div className="bg-gray-50 p-4 text-center">
                    <button
                        onClick={onClose}
                        className="text-indigo-600 font-semibold hover:text-indigo-800 text-sm"
                    >
                        Close Details
                    </button>
                </div>
            </div>
        </div>
    );
};

export default function Calendar2026() {
    const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 1));
    const [selectedDate, setSelectedDate] = useState(null);
    const [filter, setFilter] = useState('all');

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);

    const prevMonth = () => {
        setCurrentDate(new Date(year, month - 1, 1));
    };

    const nextMonth = () => {
        setCurrentDate(new Date(year, month + 1, 1));
    };

    const filteredEvents = useMemo(() => {
        return eventsData.filter(evt => filter === 'all' || evt.category === filter);
    }, [filter]);

    const getEventsForDay = (day) => {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        return filteredEvents.filter(e => e.date === dateStr);
    };

    const handleDateClick = (day) => {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        // Get all events for the modal, ignoring filter so user sees everything on click if they want,
        // or stick to filtered. Let's show ALL events in modal for context.
        const allEventsForDay = eventsData.filter(e => e.date === dateStr);
        // Fix timezone offset issue by creating date manually
        const d = new Date(year, month, day);
        setSelectedDate({ date: d, events: allEventsForDay });
    };

    // Generate grid
    const grid = [];
    // Empty slots for previous month
    for (let i = 0; i < firstDay; i++) {
        grid.push(<div key={`empty-${i}`} className="h-24 md:h-32 bg-gray-50/50 border border-gray-100"></div>);
    }
    // Days
    for (let d = 1; d <= daysInMonth; d++) {
        const dayEvents = getEventsForDay(d);
        const isToday = false; // Since it's 2026, mostly relevant for future use or mock

        grid.push(
            <div
                key={d}
                onClick={() => handleDateClick(d)}
                className={`h-24 md:h-32 border border-gray-100 p-1 md:p-2 flex flex-col hover:bg-indigo-50 transition cursor-pointer overflow-hidden relative group bg-white`}
            >
        <span className={`text-sm font-semibold w-7 h-7 flex items-center justify-center rounded-full ${isToday ? 'bg-indigo-600 text-white' : 'text-gray-700 group-hover:bg-white/50'}`}>
          {d}
        </span>

                <div className="flex flex-col gap-1 mt-1 overflow-y-auto hide-scrollbar">
                    {dayEvents.slice(0, 3).map((evt, idx) => (
                        <div
                            key={idx}
                            className={`text-[10px] md:text-xs truncate px-1.5 py-0.5 rounded-md shadow-sm ${categoryColors[evt.category]} opacity-90 hover:opacity-100`}
                            title={evt.title}
                        >
                            {evt.title}
                        </div>
                    ))}
                    {dayEvents.length > 3 && (
                        <div className="text-[10px] text-gray-500 font-medium pl-1">
                            + {dayEvents.length - 3} more
                        </div>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 md:p-8">

            <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200">

                {/* Header */}
                <div className="bg-indigo-700 p-6 md:p-8 text-white">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                        <div>
                            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">2026 Calendar</h1>
                            <p className="text-indigo-200 mt-1 flex items-center gap-2">
                                <Globe size={16} /> Global Events & Major Anniversaries
                            </p>
                        </div>

                        {/* Month Navigation */}
                        <div className="flex items-center bg-indigo-800/50 rounded-full p-1 backdrop-blur-sm">
                            <button onClick={prevMonth} className="p-2 hover:bg-white/10 rounded-full transition">
                                <ChevronLeft size={24} />
                            </button>
                            <div className="w-48 text-center font-bold text-xl">
                                {MONTHS[month]} {year}
                            </div>
                            <button onClick={nextMonth} className="p-2 hover:bg-white/10 rounded-full transition">
                                <ChevronRight size={24} />
                            </button>
                        </div>
                    </div>

                    {/* Filters */}
                    <div className="mt-8 flex flex-wrap gap-2 justify-center md:justify-start">
                        {Object.keys(categoryLabels).map(key => (
                            <button
                                key={key}
                                onClick={() => setFilter(key)}
                                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border
                  ${filter === key
                                    ? 'bg-white text-indigo-700 border-white shadow-lg scale-105'
                                    : 'bg-indigo-900/30 border-transparent text-indigo-100 hover:bg-indigo-800/50'
                                }`}
                            >
                                {categoryLabels[key]}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Legend (Mobile/Desktop Compact) */}
                <div className="bg-gray-50 border-b border-gray-200 px-6 py-3 flex flex-wrap gap-4 text-xs md:text-sm text-gray-600 justify-center">
                    <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-red-500"></div> Holiday</div>
                    <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-blue-500"></div> Sports</div>
                    <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-purple-500"></div> Religion</div>
                    <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-yellow-500"></div> Anniversary</div>
                    <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-green-500"></div> Observance</div>
                </div>

                {/* Calendar Grid */}
                <div className="p-2 md:p-6">
                    {/* Weekday Headers */}
                    <div className="grid grid-cols-7 mb-2 text-center">
                        {DAYS.map(day => (
                            <div key={day} className="text-gray-400 font-bold text-xs uppercase tracking-wider py-2">
                                {day}
                            </div>
                        ))}
                    </div>

                    {/* Days */}
                    <div className="grid grid-cols-7 bg-gray-200 gap-px border border-gray-200 rounded-lg overflow-hidden">
                        {grid}
                    </div>
                </div>

                {/* Footer */}
                <div className="bg-gray-50 p-4 text-center text-gray-400 text-xs border-t border-gray-100">
                    Dates for Islamic holidays are subject to moon sightings. Projected dates used for some sports events.
                </div>

            </div>

            {/* Modal */}
            {selectedDate && (
                <EventDetailModal
                    date={selectedDate.date}
                    events={selectedDate.events}
                    onClose={() => setSelectedDate(null)}
                />
            )}
        </div>
    );
}