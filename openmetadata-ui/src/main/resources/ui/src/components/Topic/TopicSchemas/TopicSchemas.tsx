/*
 *  Copyright 2022 Collate.
 *  Licensed under the Apache License, Version 2.0 (the "License");
 *  you may not use this file except in compliance with the License.
 *  You may obtain a copy of the License at
 *  http://www.apache.org/licenses/LICENSE-2.0
 *  Unless required by applicable law or agreed to in writing, software
 *  distributed under the License is distributed on an "AS IS" BASIS,
 *  WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 *  See the License for the specific language governing permissions and
 *  limitations under the License.
 */

import React, { FC } from 'react';
import { Topic, } from '../../../generated/entity/data/topic';
import { TopicSchemasFieldsProps, } from './TopicSchemas.interface';
import { useGenericContext } from '../../Customization/GenericProvider/GenericProvider';
import TopicSchemaFields from '../TopicSchema/TopicSchema';
import ExpandableCard from '../../common/ExpandableCard/ExpandableCard';

const TopicSchemasFields: FC<TopicSchemasFieldsProps> = ({}) => {

  const {
    data: topicDetails,
  } = useGenericContext<Topic>();

  const schemas = topicDetails.messageSchemas
    ?.map((schema) => ({
    name: JSON.parse(schema.schemaText ?? '{"name": "Unknown"}').name,
    schema: schema
  })) ?? [];

  return (
    <div>
      {schemas.map((schema) => (
        <div className="mb-2">
        <ExpandableCard
        cardProps={{
        title: schema.name,
      }}
        defaultExpanded={false}>
          <TopicSchemaFields messageSchema={schema.schema} />
        </ExpandableCard>
        </div>
      ))}
    </div>

  );
};

export default TopicSchemasFields;
