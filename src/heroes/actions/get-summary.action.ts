import { heroAPi } from "../api/hero.api"
import type { SummaryInformationResponse } from "../types/summary-information.response";


export const getSummaryAction = async() => {
    const {data} = await heroAPi.get<SummaryInformationResponse>("/summary");

    return data
}