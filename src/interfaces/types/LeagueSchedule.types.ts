//------------------------------ LEAGUE SCHEDULE RESPONSE TRANSFORMATION ------------------------------//
export interface GameOverviewResponse {

  id: string
  date: string
  name: string
  shortName: string

  season: {
    year: number
    type: number
  }

  competitions: {

    id: string
    date: string

    competitors: {
        id: string
        type: string
        homeAway: string
        team: {
            id: string
            name: string
            abbreviation: string
            displayName: string
            logo: string
        }
        score: string
        records: {
            summary: string
        }[]
    }[]

    status: {
        displayClock: string
        period: number
        type: {
            id: string
            name: string
            state: string
            description: string
            detail: string
            shortDetail: string
        }
    }

    startDate: string

    series: {
        summary: string
    }

    situation?: {
        downDistanceText?: string
        possession?: string
        balls?: number
        strikes?: number
        outs?: number
        onFirst?: boolean
        onSecond?: boolean
        onThird?: boolean
    }
  }[]
}


//we will use this interface in the actual views to simplify data access
export interface GameOverview {
    id: string
    date: string
    seasonType: number,
    awayTeam: {
        id: string
        abbreviation: string
        name: string
        logo: string
        score: string
    }
    homeTeam: {
        id: string
        abbreviation: string
        name: string
        logo: string
        score: string
    }
    status: {
        state: string
        shortDetail: string
        period: number
        displayClock: string
    }
    situation?: {
        downDistanceText?: string
        possession?: string
        count?: string
        outs?: number
        onFirst?: boolean
        onSecond?: boolean
        onThird?: boolean
    }
    seriesSummary?: string
}



//----------------------------- OVERALL SCHEDULE RESPONSE TRANSFORMATION -----------------------------//
export interface LeagueScheduleResponse {

    leagues: {
        calendarEndDate?: string
        season: {
            year: number
            type: {
                type: number
                name: string
            }
        }
    }[]

    events: GameOverviewResponse[]

    day?: {
        date: string
    }

    week?: {
        number: number
        teamsOnBye: {
            logo: string
        abbreviation: string
        }[]
    }
}

/**
 * The exported interface we'll use for the scoreboard response
 * Will contain all the data of the current requested games
 */
export interface LeagueSchedule {
    
    endpoint: string
    season: number //season year and type
    seasonType: number
    seasonTypeName: string //the name of the season type (ex: regular, preseason, etc)
    totalGames: number //the total games of the request
    seasonEndDate: string //if needed, the season end date
    schedule: {
        activeGames: { //all of the active games filtered
            id: string
            name: string
            games: GameOverview[]
        }
        upcomingGames: { //all of the upcoming games filtered
            id: string
            name: string
            games: GameOverview[]
        }
        completedGames: {  //all of the completed games filtered
            id: string
            name: string
            games: GameOverview[]
        }
    }

    day?: string //if not an NFL game, the date in mm/dd/yyyy format
    formattedDay?: string
    week?: number //if NFL game, week #

    teamsOnBye?: {
        logo: string
        abbreviation: string
    }[] //if NFL, the teams on a bye week
}