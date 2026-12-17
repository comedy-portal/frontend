export type RatingColor = 'gray' | 'red' | 'yellow' | 'green'

// Marks 1-3 are low, 4-7 average and 8-10 high; 0 means "no rating yet"
export const getRatingColor = (value: number): RatingColor => {
    if (value >= 1 && value <= 3) {
        return 'red'
    }

    if (value > 3 && value <= 7) {
        return 'yellow'
    }

    if (value > 7 && value <= 10) {
        return 'green'
    }

    return 'gray'
}
