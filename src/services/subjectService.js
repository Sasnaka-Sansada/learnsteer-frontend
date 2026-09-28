import { api } from './api';
import { subjects as fallbackSubjects } from '../data/subjectData';

export const getSubjects = async (fallback = fallbackSubjects) => {
    try {
        const response = await api.subjects();

        const payload = response?.data ?? response ?? {}

        // Check if the response is subjectArray
        const apiSubjects = Array.isArray(payload.subjects)
            ? payload.subjects
            : Array.isArray(payload)
                ? payload
                : [];

        // get Island Rank if Exists
        const islandRank =
            payload.island_rank ??
            null;

        const stream = 
            payload.stream ??
            null;
        return {
            subjects: apiSubjects.length > 0 ? apiSubjects : fallback,
            islandRank,
            stream: stream,
        };

    } catch (error) {
        console.error('Failed to load subjects from API, using local fallback data:', error);

        // return dummy subject data
        return {
            subjects: fallback,
            islandRank: null,
            stream : null,
        };
    }

};
export const getLessonList = async(id) => {
    try {
        const response = await api.lessonListSpecificSubject(id);
        console.log(response);
        return response;
        
    } catch (error) {
        console.error("Failed to Get Lesson List",error);
        return;
    }
}
export { fallbackSubjects };
