    // This file contains data for creating calendars
    // It is called from classes.ejs
    // this data could be read from a JSON file or database?
    const calendars = [
        // data for Kyoto Kita
        {
            year: "2027",month: "1",cal_1: "cal-木",cal_2: "cal-1", arrDates: [14,28], note: ""
        },
        {
            year: "2027",month: "2",cal_1: "cal-木",cal_2: "cal-2", arrDates: [25], note: ""
        },

        
        {
            year: "2027",month: "1",cal_1: "cal-金",cal_2: "cal-1", arrDates: [8,22], note: "＊22日ウィングス京都"
        },
        {
            year: "2027",month: "2",cal_1: "cal-金",cal_2: "cal-2", arrDates: [5,19], note: "＊両日ともウィングス京都"
        },

        {
            year: "2027",month: "1",cal_1: "cal-土",cal_2: "cal-1", arrDates: [9,23], note: "＊両日ともウィングス京都"
        },
        {
            year: "2027",month: "2",cal_1: "cal-土",cal_2: "cal-2", arrDates: [13,27], note: "＊両日ともウィングス京都"
        },


        // data for Kyoto Asahi
        // now this is Gocomachi 
        {
            year: "2027",month: "1",cal_1: "cal-3土",cal_2: "cal-1", arrDates: [16], note: ""
        },
        {
            year: "2027",month: "2",cal_1: "cal-3土",cal_2: "cal-2", arrDates: [20], note: ""
        },

        // data for Kyoto JEUGIA
        {
            year: "2027",month: "1",cal_1: "cal-2金",cal_2: "cal-1", arrDates: [22], note: ""
        },
        {
            year: "2027",month: "2",cal_1: "cal-2金",cal_2: "cal-2", arrDates: [26], note: ""
        },
       
        // data for Fukui Wednesday month classes
        {
            year: "2027",month: "1",cal_1: "cal-水",cal_2: "cal-1", arrDates: [20], note: ""
        },
        {
            year: "2027",month: "2",cal_1: "cal-水",cal_2: "cal-2", arrDates: [17], note: ""
        },

        // data for Fukui Newspaper classes
        {
            year: "2027",month: "1",cal_1: "cal-火",cal_2: "cal-1", arrDates: [19], note: ""
        },
        {
            year: "2027",month: "2",cal_1: "cal-火",cal_2: "cal-2", arrDates: [16], note: ""
        },

        // data for Fukui Sabae classes
        {
            year: "2027",month: "1",cal_1: "cal-月",cal_2: "cal-1", arrDates: [18], note: ""
        },
        {
            year: "2027",month: "2",cal_1: "cal-月",cal_2: "cal-2", arrDates: [15], note: ""
        },


    ];

module.exports = {
    calendars
};


