import { PageHeader } from "@/components/common/page-header";
import { PortfolioCards } from "@/components/organize/portfolio-cards";
import { NewPortfolioDialog } from "@/components/organize/new-portfolio-dialog";
import { TagList } from "@/components/organize/tag-list";
import { TagAssignment } from "@/components/organize/tag-assignment";

export default function OrganizePage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Organize" subtitle="Separate books, and tags that cut across them." actions={<NewPortfolioDialog />} />

      <section aria-labelledby="portfolios-heading">
        <h2 id="portfolios-heading" className="label-caps mb-3">
          Portfolios
        </h2>
        <PortfolioCards />
      </section>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[17rem_minmax(0,1fr)]">
        <TagList />
        <TagAssignment />
      </div>
    </div>
  );
}
