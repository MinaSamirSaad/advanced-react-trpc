import Spinner from "@/features/shared/components/ui/Spinner";
import { ExperienceCard } from "./ExperienceCard";
import { ExperienceForList } from "../types";


interface ExperienceListProps {
  experiences: ExperienceForList[];
  isLoading?: boolean;
  noExperiencesMessage?: string;
}

export function ExperienceList ( props : ExperienceListProps) {
  const { 
    experiences,
    isLoading,
    noExperiencesMessage = "No Experiences found"
  } = props;
  return (
 <div className="space-y-4 p-4">
      {experiences.map((experience) => (
        <ExperienceCard key={experience.id} experience={experience} />
      ))}
      {
        isLoading && (
        <div className="flex justify-center">
            <Spinner/>
          </div>
        )
      }
      {
        !isLoading && experiences.length === 0 && (
        <div className="flex justify-center">{noExperiencesMessage}</div>
        )
      }
 </div>
 ) 
}
