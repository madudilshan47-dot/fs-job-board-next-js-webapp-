import { CheckCircle2, Circle, XCircle } from "lucide-react";

const STATUSES = ["APPLIED", "SHORTLISTED", "INTERVIEW", "OFFERED"];

export default function StatusTimeline({ currentStatus }: { currentStatus: string }) {
  const isRejected = currentStatus === "REJECTED";
  
  // If rejected, we don't know exactly which stage they were rejected at in this simple data model,
  // but let's just show a rejected state or show the standard pipeline with a cross.
  // For simplicity, if rejected, just show a red badge instead of the full timeline.
  if (isRejected) {
    return (
      <div className="flex items-center gap-2 text-red-600 bg-red-50 px-4 py-2 rounded-lg border border-red-200">
        <XCircle className="w-5 h-5" />
        <span className="font-bold text-sm">Application Rejected</span>
      </div>
    );
  }

  const currentIndex = STATUSES.indexOf(currentStatus);

  return (
    <div className="flex items-center w-full max-w-sm mt-4 md:mt-0">
      {STATUSES.map((status, index) => {
        const isCompleted = index < currentIndex;
        const isCurrent = index === currentIndex;
        const isPending = index > currentIndex;

        return (
          <div key={status} className="flex items-center flex-1 last:flex-none">
            {/* Circle */}
            <div className="relative flex flex-col items-center group">
              <div 
                className={`w-6 h-6 rounded-full flex items-center justify-center border-2 transition-colors
                  ${isCompleted ? 'bg-blue-600 border-blue-600' : ''}
                  ${isCurrent ? 'bg-white border-blue-600 text-blue-600' : ''}
                  ${isPending ? 'bg-white border-gray-300' : ''}
                `}
              >
                {isCompleted ? (
                  <CheckCircle2 className="w-4 h-4 text-white" />
                ) : isCurrent ? (
                  <Circle className="w-2 h-2 fill-current" />
                ) : null}
              </div>
              <div className="absolute top-8 w-20 text-center -ml-7 hidden group-hover:block md:block">
                <span className={`text-[10px] font-bold ${isCurrent || isCompleted ? 'text-gray-900' : 'text-gray-400'}`}>
                  {status}
                </span>
              </div>
            </div>

            {/* Line connecting circles */}
            {index < STATUSES.length - 1 && (
              <div 
                className={`flex-1 h-0.5 mx-2 transition-colors
                  ${index < currentIndex ? 'bg-blue-600' : 'bg-gray-200'}
                `}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
