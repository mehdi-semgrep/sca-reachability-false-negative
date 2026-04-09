import * as yaml from 'js-yaml';
import { Request, Response } from 'express';

export function loadUserConfig(req: Request, res: Response) {
  const yamlContent = req.body.config;
  const config = yaml.load(yamlContent);
  res.json({ status: 'ok', config });
}
