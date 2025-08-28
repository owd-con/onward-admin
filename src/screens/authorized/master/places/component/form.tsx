import { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import { Button, Divider, Input, Modal } from '@/components';
import SelectDropdown from '@/components/select-dropdown';
import RegionSelect from '@/components/select-remote/region';

import { useArea } from '@/services/area/hooks';
import type { RootState } from '@/services/store';
import { type PlacesData, placeSubtypeOptions, placeTypeOptions } from './type';

interface FormSectionProps {
  data?: PlacesData;
  onClose: () => void;
}

const FormSection = ({ data, onClose }: FormSectionProps) => {
  const FormState = useSelector((state: RootState) => state.form);

  const [code, setCode] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [type, setType] = useState<string>('');
  const [subtype, setSubtype] = useState<string>('');
  const [postal_code, setPostalCode] = useState<string>('');
  const [latitude, setLatitude] = useState<string>('');
  const [longitude, setLongitude] = useState<string>('');
  const [parent_id, setParentID] = useState<string>('');

  const { createArea, createAreaResult, updateArea, updateAreaResult } = useArea();

  const onSubmit = async () => {
    const payload = {
      code,
      name,
      type,
      subtype,
      postal_code,
      latitude: parseFloat(latitude),
      longitude: parseFloat(longitude),
      parent_id,
    };

    if (data) {
      updateArea({ id: data?.id, payload });
    } else {
      createArea(payload);
    }
  };

  type AreaValue = { id: string | number; [key: string]: any };

  const [selectedCountry, setSelectedCountry] = useState<{
    label: string;
    value: AreaValue;
  } | null>(null);

  const [selectedProvince, setSelectedProvince] = useState<{
    label: string;
    value: AreaValue;
  } | null>(null);

  const [selectedRegency, setSelectedRegency] = useState<{
    label: string;
    value: AreaValue;
  } | null>(null);

  const [selectedDistrict, setSelectedDistrict] = useState<{
    label: string;
    value: AreaValue;
  } | null>(null);

  const [selectedVillage, setSelectedVillage] = useState<{
    label: string;
    value: AreaValue;
  } | null>(null);

  const filteredSubtypes = useMemo(() => (type ? placeSubtypeOptions.filter((o) => o.type === type) : []), [type]);

  const handleCountryChange = (value: { label: string; value: object } | null) => {
    if (value && value.value && typeof value.value === 'object' && 'id' in value.value) {
      setSelectedCountry({
        label: value.label,
        value: value.value as AreaValue,
      });
    } else {
      setSelectedCountry(null);
    }
  };

  const handleProviceChange = (value: { label: string; value: object } | null) => {
    if (value && value.value && typeof value.value === 'object' && 'id' in value.value) {
      setSelectedProvince({
        label: value.label,
        value: value.value as AreaValue,
      });
    } else {
      setSelectedProvince(null);
    }
    setSelectedRegency(null);
    setSelectedDistrict(null);
    setSelectedVillage(null);
  };

  const handleRegencyChange = (value: { label: string; value: object } | null) => {
    if (value && value.value && typeof value.value === 'object' && 'id' in value.value) {
      setSelectedRegency({
        label: value.label,
        value: value.value as AreaValue,
      });
      setSelectedDistrict({
        label: '',
        value: { id: '' },
      });
    } else {
      setSelectedRegency(null);
      setSelectedDistrict(null);
    }
    setSelectedVillage(null);
  };

  const handleDistrictChange = (value: { label: string; value: object } | null) => {
    if (value && value.value && typeof value.value === 'object' && 'id' in value.value) {
      setSelectedDistrict({
        label: value.label,
        value: value.value as AreaValue,
      });
    } else {
      setSelectedDistrict(null);
    }
    setSelectedVillage(null);
  };

  const handleVillageChange = (value: { label: string; value: object } | null) => {
    if (value && value.value && typeof value.value === 'object' && 'id' in value.value) {
      setSelectedVillage({
        label: value.label,
        value: value.value as AreaValue,
      });
    } else {
      setSelectedVillage(null);
    }
  };

  useEffect(() => {
    if (createAreaResult?.isSuccess || updateAreaResult?.isSuccess) {
      onClose();
    }
  }, [createAreaResult, updateAreaResult]);

  useEffect(() => {
    if (data) {
      setCode(data?.code ?? '');
      setName(data?.name ?? '');
      setType(data?.type ?? '');
      setPostalCode(data?.postal_code ?? '');
      setLatitude(String(data?.latitude) ?? '');
      setLongitude(String(data?.longitude) ?? '');

      if (data?.type !== 'place') {
        setSubtype(data?.subtype ?? '');
      }

      if (data?.subtype === 'province') {
        setSelectedCountry({ label: data?.administrative_area?.country, value: { id: data?.administrative_area?.country_id } });
      }

      if (data?.type !== 'country') {
        if (data?.subtype !== 'province') {
          setSelectedProvince({ label: data?.administrative_area?.province, value: { id: data?.administrative_area?.province_id } });
        }

        if (data?.subtype !== 'province' && data?.subtype !== 'regency') {
          setSelectedRegency({ label: data?.administrative_area?.regency, value: { id: data?.administrative_area?.regency_id } });
        }

        if (data?.subtype !== 'province' && data?.subtype !== 'regency' && data?.subtype !== 'district') {
          setSelectedDistrict({ label: data?.administrative_area?.district, value: { id: data?.administrative_area?.district_id } });
        }

        if (data?.type === 'airport' || data?.type === 'seaport' || data?.type === 'place') {
          setSelectedVillage({ label: data?.administrative_area?.village, value: { id: data?.administrative_area?.village_id } });
        }
      }
    }
  }, [data]);

  useEffect(() => {
    let parentId = '';

    if (subtype === 'province') {
      parentId = String(selectedCountry?.value?.id);
    }

    if (subtype !== 'province') {
      parentId = String(selectedProvince?.value?.id);
    }

    if (subtype !== 'province' && subtype !== 'regency') {
      parentId = String(selectedRegency?.value?.id);
    }

    if (subtype !== 'province' && subtype !== 'regency' && subtype !== 'district') {
      parentId = String(selectedDistrict?.value?.id);
    }

    if (type === 'airport' || type === 'seaport' || type === 'place') {
      parentId = String(selectedVillage?.value?.id);
    }

    setParentID(parentId);
  }, [selectedCountry, selectedProvince, selectedRegency, selectedDistrict, selectedVillage]);

  // keep `subtype` valid when `type` changes
  useEffect(() => {
    if (!type) {
      return;
    }

    const stillValid = placeSubtypeOptions.some((o) => o.value === subtype && o.type === type);
    if (!stillValid) setSubtype('');
  }, [type, subtype]);

  return (
    <Modal.Wrapper open onClose={() => onClose()} closeOnOutsideClick={false} className="lg:!max-w-3xl max-w-full">
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:bg-primary before:absolute before:-bottom-2">{data ? 'Update Places' : 'Create New Places'}</span>
      </Modal.Header>
      <Divider />
      <Modal.Body className="space-y-2 lg:space-y-4 overflow-auto scroll-smooth !max-h-[calc(100vh-300px)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 ">
          <Input label="Code" required value={code} onChange={(v) => setCode(v?.target?.value)} error={FormState?.errors?.code as string | undefined} />

          <Input label="Name" required value={name} onChange={(v) => setName(v?.target?.value)} error={FormState?.errors?.name as string | undefined} />

          <SelectDropdown<{ label: string; value: string }>
            label="Place Type"
            placeholder=""
            value={placeTypeOptions.find((opt) => opt.value === type) ?? null}
            onChange={(opt) => setType(opt.value)}
            onClear={() => setType('')}
            getLabel={(opt) => opt.label}
            data={placeTypeOptions}
            error={FormState?.errors?.type as string | ''}
          />

          {type !== '' && type !== 'place' && (
            <SelectDropdown<{ label: string; value: string; type: string }>
              key={type || 'all'}
              label="Place Sub Type"
              placeholder="Filter by type"
              value={placeSubtypeOptions.find((opt) => opt.value === subtype) ?? null}
              onChange={(opt) => setSubtype(opt.value)}
              onClear={() => setSubtype('')}
              getLabel={(opt) => opt.label}
              data={filteredSubtypes}
              error={FormState?.errors?.subtype as string | ''}
            />
          )}

          {(type != '' || subtype !== '') && (
            <>
              {subtype === 'province' && (
                <RegionSelect
                  label="Country"
                  initValue={selectedCountry}
                  placeholder="search country name"
                  required
                  value={selectedCountry}
                  onChange={handleCountryChange}
                  subtype="country"
                  autoload
                  error={FormState?.errors?.parent_id as string | undefined}
                />
              )}

              {(subtype !== 'country' || type === 'place') && (
                <>
                  {subtype !== 'province' && (
                    <RegionSelect
                      label="Province"
                      initValue={selectedProvince}
                      placeholder="search provice name"
                      required
                      value={selectedProvince}
                      onChange={handleProviceChange}
                      subtype="province"
                      autoload
                      error={FormState?.errors?.parent_id as string | undefined}
                    />
                  )}

                  {subtype !== 'province' && subtype !== 'regency' && (
                    <RegionSelect
                      label="Regency"
                      initValue={selectedRegency}
                      placeholder="search regency name"
                      required
                      disabled={!selectedProvince}
                      value={selectedRegency}
                      onChange={handleRegencyChange}
                      subtype="regency"
                      parent_id={selectedProvince?.value?.id ? String(selectedProvince?.value?.id) : undefined}
                      autoload
                      error={FormState?.errors?.parent_id as string | undefined}
                    />
                  )}

                  {subtype !== 'province' && subtype !== 'regency' && subtype !== 'district' && (
                    <RegionSelect
                      label="District"
                      initValue={selectedDistrict}
                      placeholder="search district name"
                      required
                      disabled={!selectedRegency}
                      value={selectedDistrict}
                      onChange={handleDistrictChange}
                      subtype="district"
                      parent_id={selectedRegency?.value?.id ? String(selectedRegency?.value?.id) : undefined}
                      autoload
                      error={FormState?.errors?.parent_id as string | undefined}
                    />
                  )}
                </>
              )}

              {(type === 'airport' || type == 'seaport' || type == 'place') && (
                <RegionSelect
                  label="Village"
                  initValue={selectedVillage}
                  placeholder="search village name"
                  required
                  disabled={!selectedDistrict}
                  value={selectedVillage}
                  onChange={handleVillageChange}
                  subtype="village"
                  parent_id={selectedDistrict?.value?.id ? String(selectedDistrict?.value?.id) : undefined}
                  autoload
                  error={FormState?.errors?.parent_id as string | undefined}
                />
              )}
            </>
          )}

          <Input label="Latitude" value={latitude} onChange={(v) => setLatitude(v?.target?.value)} error={FormState?.errors?.latitude as string | undefined} />

          <Input label="Longitude" value={longitude} onChange={(v) => setLongitude(v?.target?.value)} error={FormState?.errors?.longitude as string | undefined} />
        </div>
      </Modal.Body>
      <Divider />
      <Modal.Footer>
        <Button variant="primary" shape="wide" onClick={onSubmit} isLoading={createAreaResult?.isLoading || updateAreaResult?.isLoading}>
          Save
        </Button>
        <Button onClick={() => onClose()}>Cancel</Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default FormSection;
