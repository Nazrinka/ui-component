export default function GradientButton() {
  return (
    <button className="px-6 py-2 rounded-md relative inline-flex items-center justify-center overflow-hidden bg-primary text-primary-foreground font-medium transition-all duration-300 group">
      <span className="absolute top-0 right-0 inline-block w-4 h-4 transition-all duration-500 ease-in-out bg-accent rounded-full group-hover:-mr-4 group-hover:-mt-4">
        <span className="absolute top-0 right-0 w-5 h-5 rotate-45 translate-x-1/2 -translate-y-1/2 bg-white opacity-20"></span>
      </span>
      <span className="absolute bottom-0 left-0 w-full h-full transition-all duration-500 ease-in-out delay-200 -translate-x-full translate-y-full bg-accent rounded-2xl group-hover:mb-12 group-hover:translate-x-0"></span>
      <span className="relative w-full text-left transition-colors duration-200 ease-in-out group-hover:text-white">
        Hover Me
      </span>
    </button>
  );
}
