    // This file contains data for creating calendars
    // It is called from classes.ejs
    // this data could be read from a JSON file or database?
    const calendars = [
        // data for Kyoto Kita
        {
            year: "2026",month: "12",cal_1: "cal-木",cal_2: "cal-1", arrDates: [10,24], note: "10日お昼のみウィングス京都"
        },
        {
            year: "2027",month: "1",cal_1: "cal-木",cal_2: "cal-2", arrDates: [14,28], note: ""
        },

        
        {
            year: "2026",month: "12",cal_1: "cal-金",cal_2: "cal-1", arrDates: [4,18], note: "＊4日ウィングス京都"
        },
        {
            year: "2027",month: "1",cal_1: "cal-金",cal_2: "cal-2", arrDates: [8,22], note: "＊22日ウィングス京都"
        },

        {
            year: "2026",month: "12",cal_1: "cal-土",cal_2: "cal-1", arrDates: [12], note: "＊12日ウィングス京都"
        },
        {
            year: "2027",month: "1",cal_1: "cal-土",cal_2: "cal-2", arrDates: [9,23], note: "＊両日ともウィングス京都"
        },


        // data for Kyoto Asahi
        // now this is Gocomachi 
        {
            year: "2026",month: "12",cal_1: "cal-3土",cal_2: "cal-1", arrDates: [19], note: ""
        },
        {
            year: "2027",month: "1",cal_1: "cal-3土",cal_2: "cal-2", arrDates: [16], note: ""
        },

        // data for Kyoto JEUGIA
        {
            year: "2026",month: "12",cal_1: "cal-2金",cal_2: "cal-1", arrDates: [25], note: ""
        },
        {
            year: "2027",month: "1",cal_1: "cal-2金",cal_2: "cal-2", arrDates: [22], note: ""
        },
       
        // data for Fukui Wednesday month classes
        {
            year: "2026",month: "12",cal_1: "cal-水",cal_2: "cal-1", arrDates: [2,16], note: ""
        },
        {
            year: "2027",month: "1",cal_1: "cal-水",cal_2: "cal-2", arrDates: [20], note: ""
        },

        // data for Fukui Newspaper classes
        {
            year: "2026",month: "12",cal_1: "cal-火",cal_2: "cal-1", arrDates: [1,15], note: ""
        },
        {
            year: "2027",month: "1",cal_1: "cal-火",cal_2: "cal-2", arrDates: [19], note: ""
        },

        // data for Fukui Sabae classes
        {
            year: "2026",month: "12",cal_1: "cal-月",cal_2: "cal-1", arrDates: [14], note: ""
        },
        {
            year: "2027",month: "1",cal_1: "cal-月",cal_2: "cal-2", arrDates: [18], note: ""
        },


    ];

module.exports = {
    calendars
};


