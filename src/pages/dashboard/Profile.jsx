import { Camera, Mail, Phone, MapPin, Building2, Calendar } from "lucide-react";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Badge from "../../components/ui/Badge";

const META = [
  { icon: Mail, label: "Email", value: "jane.doe@acme.com" },
  { icon: Phone, label: "Phone", value: "+1 (800) 555-0142" },
  { icon: Building2, label: "Company", value: "Acme Retail" },
  { icon: MapPin, label: "Location", value: "Mumbai, IN" },
  { icon: Calendar, label: "Member since", value: "Jan 2023" },
];

export default function Profile() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink-900">
          Profile
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          Manage your personal information and account details.
        </p>
      </div>

      {/* Profile header card */}
      <Card className="overflow-hidden">
        <div className="h-28 bg-gradient-to-r from-brand-600 via-brand-500 to-brand-700" />
        <div className="px-6 pb-6">
          <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              <div className="relative">
                <span className="grid size-24 place-items-center rounded-2xl border-4 border-white bg-brand-600 font-display text-3xl font-bold text-white shadow-soft">
                  JD
                </span>
                <button className="absolute -bottom-1 -right-1 grid size-8 place-items-center rounded-full border-2 border-white bg-ink-900 text-white hover:bg-ink-700">
                  <Camera className="size-4" />
                </button>
              </div>
              <div className="pb-1">
                <h2 className="font-display text-xl font-bold text-ink-900">
                  Jane Doe
                </h2>
                <p className="text-sm text-ink-500">
                  Operations Lead · Acme Retail
                </p>
              </div>
            </div>
            <Badge tone="success" className="self-start sm:self-auto">
              Active account
            </Badge>
          </div>

          <dl className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {META.map((item) => (
              <div key={item.label} className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-ink-100 text-ink-500">
                  <item.icon className="size-5" />
                </span>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-ink-400">
                    {item.label}
                  </dt>
                  <dd className="text-sm font-medium text-ink-800">
                    {item.value}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </Card>

      {/* Edit form */}
      <Card className="p-6">
        <h2 className="font-display text-base font-bold text-ink-900">
          Personal information
        </h2>
        <p className="mt-1 text-sm text-ink-500">
          Update your details. This is a frontend demo — changes are not saved.
        </p>
        <form
          className="mt-6 grid gap-5 sm:grid-cols-2"
          onSubmit={(e) => e.preventDefault()}
        >
          <Input id="first" label="First name" defaultValue="Jane" />
          <Input id="last" label="Last name" defaultValue="Doe" />
          <Input
            id="email"
            type="email"
            label="Email"
            defaultValue="jane.doe@acme.com"
          />
          <Input id="phone" label="Phone" defaultValue="+1 (800) 555-0142" />
          <Input id="role" label="Role" defaultValue="Operations Lead" />
          <Input id="company" label="Company" defaultValue="Acme Retail" />
          <div className="sm:col-span-2">
            <label
              htmlFor="bio"
              className="mb-1.5 block text-sm font-medium text-ink-700"
            >
              Bio
            </label>
            <textarea
              id="bio"
              rows={3}
              defaultValue="Leading regional distribution operations at Acme Retail."
              className="w-full rounded-xl border border-ink-200 bg-white px-3.5 py-2.5 text-sm text-ink-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/40"
            />
          </div>
          <div className="flex gap-3 sm:col-span-2">
            <Button type="submit">Save changes</Button>
            <Button type="reset" variant="secondary">
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
