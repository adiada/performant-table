export type Location = "Konoha" | "Suna" | "Kiri" | "Iwa" |"Kumo";

export type Health = "Healthy" | "Injured" | "Critical";

export type NarutoRecord = {
    id: string,
    name: string,
    location: Location,
    health: Health,
    power: number
}

export type SortState = "ASC" | "DESC" | "NONE";

export type SearchByOptions = "Name" | "Location";