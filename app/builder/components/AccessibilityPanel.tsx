'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { Progress } from '@/src/components/ui/progress';
import { AlertTriangle, CheckCircle, Eye, Keyboard, Volume2 } from 'lucide-react';
import { useBuilder } from '@/src/contexts/builder-context';
import { generateAccessibilityReport, getAccessibilityRecommendations } from '@/src/lib/accessibility';

export default function AccessibilityPanel() {
  const { config } = useBuilder();
  const report = generateAccessibilityReport(config);
  const recommendations = getAccessibilityRecommendations(config);

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBadge = (score: number) => {
    if (score >= 90) return 'default';
    if (score >= 70) return 'secondary';
    return 'destructive';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Eye className="h-5 w-5" />
          Accessibility Report
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Accessibility Score */}
        <div className="text-center">
          <div className={`text-3xl font-bold ${getScoreColor(report.score)}`}>
            {report.score}%
          </div>
          <Badge variant={getScoreBadge(report.score)} className="mt-2">
            {report.score >= 90 ? 'Excellent' : report.score >= 70 ? 'Good' : 'Needs Improvement'}
          </Badge>
          <Progress value={report.score} className="mt-3" />
        </div>

        {/* Contrast Issues */}
        <div>
          <h4 className="font-semibold mb-3 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4" />
            Color Contrast
          </h4>
          <div className="space-y-2">
            {report.contrastIssues.map((issue, index) => (
              <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-gray-50">
                <div className="flex items-center gap-2">
                  {issue.passes ? (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                  )}
                  <span className="text-sm">{issue.element}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500">
                    {issue.ratio.toFixed(1)}:1
                  </span>
                  <Badge variant={issue.passes ? 'default' : 'destructive'} className="text-xs">
                    {issue.level}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Feature Status */}
        <div>
          <h4 className="font-semibold mb-3">Accessibility Features</h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Keyboard className="h-4 w-4" />
                <span className="text-sm">Keyboard Navigation</span>
              </div>
              {report.keyboardNavigation ? (
                <CheckCircle className="h-4 w-4 text-green-600" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-red-600" />
              )}
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Volume2 className="h-4 w-4" />
                <span className="text-sm">Screen Reader Support</span>
              </div>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                <span className="text-sm">Focus Management</span>
              </div>
              {report.focusManagement ? (
                <CheckCircle className="h-4 w-4 text-green-600" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-red-600" />
              )}
            </div>
          </div>
        </div>

        {/* Recommendations */}
        {recommendations.length > 0 && (
          <div>
            <h4 className="font-semibold mb-3">Recommendations</h4>
            <div className="space-y-2">
              {recommendations.map((rec, index) => (
                <div key={index} className="p-2 rounded-lg bg-blue-50 border-l-4 border-blue-500">
                  <p className="text-sm text-blue-800">{rec}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}