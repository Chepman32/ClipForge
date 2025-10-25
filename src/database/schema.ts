/**
 * ClipForge Database Schema
 * WatermelonDB schema definitions
 */

import {appSchema, tableSchema} from '@nozbe/watermelondb';

export const schema = appSchema({
  version: 1,
  tables: [
    tableSchema({
      name: 'projects',
      columns: [
        {name: 'title', type: 'string'},
        {name: 'thumbnail_uri', type: 'string', isOptional: true},
        {name: 'duration', type: 'number'},
        {name: 'created_at', type: 'number'},
        {name: 'updated_at', type: 'number'},
      ],
    }),
    tableSchema({
      name: 'sequences',
      columns: [
        {name: 'project_id', type: 'string', isIndexed: true},
        {name: 'name', type: 'string'},
        {name: 'duration', type: 'number'},
        {name: 'frame_rate', type: 'number'},
        {name: 'resolution_width', type: 'number'},
        {name: 'resolution_height', type: 'number'},
        {name: 'created_at', type: 'number'},
        {name: 'updated_at', type: 'number'},
      ],
    }),
    tableSchema({
      name: 'tracks',
      columns: [
        {name: 'sequence_id', type: 'string', isIndexed: true},
        {name: 'type', type: 'string'},
        {name: 'order', type: 'number'},
        {name: 'muted', type: 'boolean'},
        {name: 'locked', type: 'boolean'},
      ],
    }),
    tableSchema({
      name: 'clips',
      columns: [
        {name: 'track_id', type: 'string', isIndexed: true},
        {name: 'type', type: 'string'},
        {name: 'source_uri', type: 'string'},
        {name: 'proxy_uri', type: 'string', isOptional: true},
        {name: 'start_time', type: 'number'},
        {name: 'duration', type: 'number'},
        {name: 'trim_in', type: 'number'},
        {name: 'trim_out', type: 'number'},
        {name: 'volume', type: 'number'},
        {name: 'speed', type: 'number'},
        {name: 'lut_id', type: 'string', isOptional: true},
      ],
    }),
    tableSchema({
      name: 'luts',
      columns: [
        {name: 'name', type: 'string'},
        {name: 'category', type: 'string'},
        {name: 'file_uri', type: 'string'},
        {name: 'thumbnail_uri', type: 'string', isOptional: true},
        {name: 'is_pro', type: 'boolean'},
        {name: 'created_at', type: 'number'},
      ],
    }),
    tableSchema({
      name: 'export_jobs',
      columns: [
        {name: 'project_id', type: 'string', isIndexed: true},
        {name: 'sequence_id', type: 'string'},
        {name: 'status', type: 'string'},
        {name: 'progress', type: 'number'},
        {name: 'output_uri', type: 'string', isOptional: true},
        {name: 'error', type: 'string', isOptional: true},
        {name: 'created_at', type: 'number'},
        {name: 'updated_at', type: 'number'},
      ],
    }),
  ],
});
