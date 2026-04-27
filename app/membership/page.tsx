import MemberList from "../Components/membership/MemberList";
import MembershipBenefits from "../Components/membership/MembershipBenefits";
import MembershipComparison from "../Components/membership/MembershipComparaison";
import MembershipCTA from "../Components/membership/MembershipCTA";
import MembershipForm from "../Components/membership/MembershipForm";
import MembershipHero from "../Components/membership/MembershipHero";
import MembershipTestimonials from "../Components/membership/MembershipTestimonials";

export default function MembershipPage() {
  return (
    <main className="bg-white text-gray-900">
      <MembershipHero />
      <MembershipForm />
      <MembershipComparison />
      {/* <MembershipTestimonials /> */}
      <MemberList />
      <MembershipBenefits />
    </main>
  );
}
