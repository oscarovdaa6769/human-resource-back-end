import type { Schema, Struct } from '@strapi/strapi';

export interface SharedExperienceYear extends Struct.ComponentSchema {
  collectionName: 'components_shared_experience_years';
  info: {
    displayName: 'ExperienceYear';
  };
  attributes: {
    maximum: Schema.Attribute.Decimal;
    minimum: Schema.Attribute.Decimal;
  };
}

export interface SharedLocation extends Struct.ComponentSchema {
  collectionName: 'components_shared_location_s';
  info: {
    displayName: 'location ';
    icon: 'pinMap';
  };
  attributes: {
    location: Schema.Attribute.Enumeration<
      [
        'Phnom_Penh',
        'Siem_Reap',
        'Battambang',
        'Sihanoukville (or Preah_Sihanouk)',
        'Kampot',
        'Kep',
        'Kratie',
        'Banlung',
        'Poipet',
        'Koh_Kong',
      ]
    >;
  };
}

export interface SharedMaxSalary extends Struct.ComponentSchema {
  collectionName: 'components_shared_max_salaries';
  info: {
    displayName: 'max_salary';
  };
  attributes: {};
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    displayName: 'Media';
    icon: 'file-video';
  };
  attributes: {
    file: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
  };
}

export interface SharedMinSalary extends Struct.ComponentSchema {
  collectionName: 'components_shared_min_salaries';
  info: {
    displayName: 'min_salary';
  };
  attributes: {};
}

export interface SharedNumber extends Struct.ComponentSchema {
  collectionName: 'components_shared_numbers';
  info: {
    displayName: 'number';
  };
  attributes: {};
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_quotes';
  info: {
    displayName: 'Quote';
    icon: 'indent';
  };
  attributes: {
    body: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    description: '';
    displayName: 'Rich text';
    icon: 'align-justify';
  };
  attributes: {
    body: Schema.Attribute.RichText;
  };
}

export interface SharedRole extends Struct.ComponentSchema {
  collectionName: 'components_shared_roles';
  info: {
    displayName: 'Role';
  };
  attributes: {
    max_role: Schema.Attribute.Integer;
    min_role: Schema.Attribute.Integer;
  };
}

export interface SharedSalaryRange extends Struct.ComponentSchema {
  collectionName: 'components_shared_salary_ranges';
  info: {
    displayName: 'salary_range';
  };
  attributes: {
    currency: Schema.Attribute.Enumeration<['USD', 'EUR', 'INR']>;
    max_salary: Schema.Attribute.Decimal;
    min_salary: Schema.Attribute.Decimal;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'Seo';
    icon: 'allergies';
    name: 'Seo';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedSlider extends Struct.ComponentSchema {
  collectionName: 'components_shared_sliders';
  info: {
    description: '';
    displayName: 'Slider';
    icon: 'address-book';
  };
  attributes: {
    files: Schema.Attribute.Media<'images', true>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'shared.experience-year': SharedExperienceYear;
      'shared.location': SharedLocation;
      'shared.max-salary': SharedMaxSalary;
      'shared.media': SharedMedia;
      'shared.min-salary': SharedMinSalary;
      'shared.number': SharedNumber;
      'shared.quote': SharedQuote;
      'shared.rich-text': SharedRichText;
      'shared.role': SharedRole;
      'shared.salary-range': SharedSalaryRange;
      'shared.seo': SharedSeo;
      'shared.slider': SharedSlider;
    }
  }
}
