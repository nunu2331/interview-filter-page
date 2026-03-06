import { useLoaderData, useSearchParams } from "react-router-dom";

type Province = {
  id: number;
  name: string;
};

type Regency = {
  id: number;
  name: string;
  province_id: number;
};

type District = {
  id: number;
  name: string;
  regency_id: number;
};

type RegionsData = {
  provinces: Province[];
  regencies: Regency[];
  districts: District[];
};

export const regionsLoader = async (): Promise<RegionsData> => {
  const response = await fetch("/data/indonesia_regions.json");

  if (!response.ok) {
    throw new Error("Failed to load regions data");
  }

  const data = (await response.json()) as RegionsData;
  return data;
};

const ChevronDownIcon = () => (
  <svg
    aria-hidden="true"
    className="h-4 w-4"
    viewBox="0 0 16 16"
    fill="none"
  >
    <path
      d="M3.5 5.75L8 10.25L12.5 5.75"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const GridIcon = () => (
  <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 16 16" fill="none">
    <path
      d="M3 3.5L7 2.5L10 3.5L13 2.5V11.5L9 12.5L6 11.5L3 12.5V3.5Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M7 2.5V10.5M10 3.5V11.5"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
  </svg>
);

const BuildingIcon = () => (
  <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 16 16" fill="none">
    <path
      d="M4 12.5V6.5L8 3.5L12 6.5V12.5"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M3.5 12.5H12.5"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <path
      d="M7 12.5V9.5H9V12.5"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </svg>
);

const GearIcon = () => (
  <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 16 16" fill="none">
    <path
      d="M8 2.75C6.48122 2.75 5.25 3.98122 5.25 5.5C5.25 7.87073 8 10.75 8 10.75C8 10.75 10.75 7.87073 10.75 5.5C10.75 3.98122 9.51878 2.75 8 2.75Z"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="8" cy="5.5" r="1.25" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

const FunnelIcon = () => (
  <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 16 16" fill="none">
    <path
      d="M3 3.5h10L9.5 7.25v3.2L6.5 12.5V7.25L3 3.5Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const FilterPage = () => {
  const { provinces, regencies, districts } = useLoaderData() as RegionsData;
  const [searchParams, setSearchParams] = useSearchParams();

  const provinceIdParam = searchParams.get("province");
  const regencyIdParam = searchParams.get("regency");
  const districtIdParam = searchParams.get("district");

  const provinceSelectValue = provinceIdParam ?? "";
  const regencySelectValue = regencyIdParam ?? "";
  const districtSelectValue = districtIdParam ?? "";

  const provinceId = provinceIdParam ? Number(provinceIdParam) : undefined;
  const regencyId = regencyIdParam ? Number(regencyIdParam) : undefined;
  const districtId = districtIdParam ? Number(districtIdParam) : undefined;

  const selectedProvince = provinces.find((province) => province.id === provinceId);

  const availableRegencies = provinceId
    ? regencies.filter((regency) => regency.province_id === provinceId)
    : [];

  const selectedRegency = availableRegencies.find((regency) => regency.id === regencyId);

  const availableDistricts = regencyId
    ? districts.filter((district) => district.regency_id === regencyId)
    : [];

  const selectedDistrict = availableDistricts.find((district) => district.id === districtId);

  const handleProvinceChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const nextProvinceId = event.target.value;

    if (!nextProvinceId) {
      setSearchParams({});
      return;
    }

    setSearchParams({ province: nextProvinceId });
  };

  const handleRegencyChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const nextRegencyId = event.target.value;

    if (!provinceIdParam) {
      setSearchParams({});
      return;
    }

    if (!nextRegencyId) {
      setSearchParams({ province: provinceIdParam });
      return;
    }

    setSearchParams({
      province: provinceIdParam,
      regency: nextRegencyId
    });
  };

  const handleDistrictChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const nextDistrictId = event.target.value;

    if (!provinceIdParam || !regencyIdParam) {
      setSearchParams({});
      return;
    }

    if (!nextDistrictId) {
      setSearchParams({
        province: provinceIdParam,
        regency: regencyIdParam
      });
      return;
    }

    setSearchParams({
      province: provinceIdParam,
      regency: regencyIdParam,
      district: nextDistrictId
    });
  };

  const isRegencyDisabled = !selectedProvince;
  const isDistrictDisabled = !selectedRegency;

  const breadcrumbSegments = [
    "Indonesia",
    selectedProvince?.name,
    selectedRegency?.name,
    selectedDistrict?.name
  ].filter(Boolean) as string[];

  const showMainContent = Boolean(selectedProvince);

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <aside className="flex w-80 flex-col border-r border-slate-200 bg-gray-50 px-8 py-8">
        <div className="mb-16 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-100 text-sky-600">
            <GridIcon />
          </div>
          <div>
            <p className="text-md font-semibold text-slate-900">
              Frontend Assessment
            </p>
            {/* <p className="text-sm font-semibold text-slate-900">
              Assessment
            </p> */}
          </div>
        </div>

        <p className="mt-4 mb-6 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
          Filter Wilayah
        </p>

        <div className="space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Provinsi
            </p>
            <div className="relative mt-4">
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
                <GridIcon />
              </span>
              <select
                name="province"
                value={provinceSelectValue}
                onChange={handleProvinceChange}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-9 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:bg-white focus:ring-2 focus:ring-sky-100"
              >
                <option value="">Pilih provinsi</option>
                {provinces.map((province) => (
                  <option key={province.id} value={province.id}>
                    {province.name}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-400">
                <ChevronDownIcon />
              </span>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Kota/Kabupaten
            </p>
            <div className="relative mt-4">
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
                <BuildingIcon />
              </span>
              <select
                name="regency"
                value={regencySelectValue}
                onChange={handleRegencyChange}
                disabled={isRegencyDisabled}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-9 text-sm text-slate-900 outline-none transition disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400 disabled:opacity-70 focus:border-sky-400 focus:bg-white focus:ring-2 focus:ring-sky-100"
              >
                <option value="">
                  {isRegencyDisabled
                    ? "Pilih provinsi terlebih dahulu"
                    : "Pilih kota/kabupaten"}
                </option>
                {availableRegencies.map((regency) => (
                  <option key={regency.id} value={regency.id}>
                    {regency.name}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-400">
                <ChevronDownIcon />
              </span>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Kecamatan
            </p>
            <div className="relative mt-4">
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
                <GearIcon />
              </span>
              <select
                name="district"
                value={districtSelectValue}
                onChange={handleDistrictChange}
                disabled={isDistrictDisabled}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-9 text-sm text-slate-900 outline-none transition disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400 disabled:opacity-70 focus:border-sky-400 focus:bg-white focus:ring-2 focus:ring-sky-100"
              >
                <option value="">
                  {isDistrictDisabled
                    ? "Pilih kota/kabupaten terlebih dahulu"
                    : "Pilih kecamatan"}
                </option>
                {availableDistricts.map((district) => (
                  <option key={district.id} value={district.id}>
                    {district.name}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-400">
                <ChevronDownIcon />
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSearchParams({})}
          className="group mt-8 inline-flex items-center justify-center gap-2 rounded-xl border border-sky-800 bg-white px-4 py-4 text-xs font-semibold uppercase text-slate-900 shadow-sm transition hover:border-sky-700 hover:bg-sky-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-sky-300 focus:ring-offset-1 focus:ring-offset-white"
        >
          <span className="text-slate-900 transition group-hover:text-white">
            <FunnelIcon />
          </span>
          <span>Reset</span>
        </button>
      </aside>

      <div className="flex flex-1 flex-col ">
        <nav className="breadcrumb bg-white px-16 py-10 mb-10 text-xs text-slate-500 border-b border-slate-200">
          <ol className="flex flex-wrap items-center gap-2">
            {breadcrumbSegments.map((segment, index) => {
              const isLastSegment = index === breadcrumbSegments.length - 1;
              const isFullHierarchy = breadcrumbSegments.length === 4;
              const shouldHighlightLast = isLastSegment && isFullHierarchy;
              return (
                <li key={`${segment}-${index}`} className="flex items-center">
                  {index > 0 && (
                    <span className="mx-1 text-slate-400">&gt;</span>
                  )}
                  <span
                    className={
                      shouldHighlightLast
                        ? "font-semibold text-sky-500"
                        : "text-slate-500"
                    }
                  >
                    {segment}
                  </span>
                </li>
              );
            })}
          </ol>
        </nav>

        <main className="flex flex-1 items-center justify-center">
          {showMainContent ? (
            <div className="flex flex-col items-center gap-10 text-center">
              {selectedProvince && (
                <section>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-sky-500">
                    Provinsi
                  </p>
                  <p className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                    {selectedProvince.name}
                  </p>
                </section>
              )}

              {selectedRegency && (
                <>
                  <span className="text-xl text-slate-300">↓</span>
                  <section>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-sky-500">
                      Kota / Kabupaten
                    </p>
                    <p className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                      {selectedRegency.name}
                    </p>
                  </section>
                </>
              )}

              {selectedDistrict && (
                <>
                  <span className="text-xl text-slate-300">↓</span>
                  <section>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-sky-500">
                      Kecamatan
                    </p>
                    <p className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                      {selectedDistrict.name}
                    </p>
                  </section>
                </>
              )}
            </div>
          ) : (
            <div className="max-w-md text-center text-sm text-slate-500">
              Silakan pilih <span className="font-semibold">provinsi</span>,
              kemudian{" "}
              <span className="font-semibold">kota/kabupaten</span> dan{" "}
              <span className="font-semibold">kecamatan</span> dari panel kiri
              untuk melihat detail wilayah yang dipilih.
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
