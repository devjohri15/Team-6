import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, ChevronLeft, ChevronRight } from 'lucide-react';
import { ExcludedFeature } from '@/types';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ExcludedFeaturesModalProps {
  isOpen: boolean;
  onClose: () => void;
  excludedFeatures: ExcludedFeature[];
  onCancel: () => void;
  onMoveForward: () => void;
  onUpdateFeatures?: (features: ExcludedFeature[]) => void;
}

export const ExcludedFeaturesModal = ({
  isOpen,
  onClose,
  excludedFeatures,
  onCancel,
  onMoveForward,
  onUpdateFeatures,
}: ExcludedFeaturesModalProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [editingFeatures, setEditingFeatures] = useState<ExcludedFeature[]>(excludedFeatures);
  const [currentFeatureIndex, setCurrentFeatureIndex] = useState(0);

  const handleFeatureUpdate = (field: keyof ExcludedFeature, value: string) => {
    const updated = [...editingFeatures];
    updated[currentFeatureIndex] = {
      ...updated[currentFeatureIndex],
      [field]: value
    };
    setEditingFeatures(updated);
  };

  const handleNextFeature = () => {
    if (currentFeatureIndex < editingFeatures.length - 1) {
      setCurrentFeatureIndex(currentFeatureIndex + 1);
    } else {
      // All features reviewed, save and close
      onUpdateFeatures?.(editingFeatures);
      onCancel();
    }
  };

  const handlePrevFeature = () => {
    if (currentFeatureIndex > 0) {
      setCurrentFeatureIndex(currentFeatureIndex - 1);
    }
  };

  const handleStepperCancel = () => {
    setCurrentStep(1);
    setCurrentFeatureIndex(0);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden">
        <AnimatePresence mode="wait">
          {currentStep === 0 ? (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <DialogHeader>
                <DialogTitle className="flex items-center space-x-2">
                  <AlertTriangle className="w-5 h-5 text-amber-500" />
                  <span>Features Excluded</span>
                </DialogTitle>
                <DialogDescription>
                  The following {excludedFeatures.length} features have been excluded from the current scope:
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-3 max-h-60 overflow-y-auto my-4">
                {excludedFeatures.map((feature) => (
                  <div key={feature.id} className="border rounded-lg p-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{feature.name}</h4>
                        <p className="text-xs text-muted-foreground mt-1">
                          {feature.description}
                        </p>
                        <Badge variant="outline" className="mt-2 text-xs">
                          {feature.reason}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <DialogFooter className="flex-col sm:flex-row gap-2">
                <Button variant="outline" onClick={handleStepperCancel} className="flex-1">
                  Review & Add Details
                </Button>
                <Button onClick={onMoveForward} className="flex-1">
                  Continue with Current Scope
                </Button>
              </DialogFooter>
            </motion.div>
          ) : (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <DialogHeader>
                <DialogTitle className="flex items-center justify-between">
                  <span>Review Feature Details</span>
                  <Badge variant="outline">
                    {currentFeatureIndex + 1} of {editingFeatures.length}
                  </Badge>
                </DialogTitle>
                <DialogDescription>
                  Add PRD and TRD details for excluded features to potentially include them later.
                </DialogDescription>
              </DialogHeader>

              {editingFeatures[currentFeatureIndex] && (
                <div className="space-y-4 my-4">
                  <div>
                    <h3 className="font-medium text-lg">{editingFeatures[currentFeatureIndex].name}</h3>
                    <p className="text-sm text-muted-foreground">{editingFeatures[currentFeatureIndex].description}</p>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <Label htmlFor="prd-details">PRD Details</Label>
                      <Textarea
                        id="prd-details"
                        placeholder="Product requirements and user stories..."
                        value={editingFeatures[currentFeatureIndex].prdDetails || ''}
                        onChange={(e) => handleFeatureUpdate('prdDetails', e.target.value)}
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="trd-details">TRD Details</Label>
                      <Textarea
                        id="trd-details"
                        placeholder="Technical requirements and implementation notes..."
                        value={editingFeatures[currentFeatureIndex].trdDetails || ''}
                        onChange={(e) => handleFeatureUpdate('trdDetails', e.target.value)}
                        className="mt-1"
                      />
                    </div>
                  </div>
                </div>
              )}

              <DialogFooter className="flex justify-between">
                <Button 
                  variant="outline" 
                  onClick={handlePrevFeature}
                  disabled={currentFeatureIndex === 0}
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>
                <Button onClick={handleNextFeature}>
                  {currentFeatureIndex === editingFeatures.length - 1 ? 'Finish' : 'Next'}
                  {currentFeatureIndex < editingFeatures.length - 1 && (
                    <ChevronRight className="w-4 h-4 ml-2" />
                  )}
                </Button>
              </DialogFooter>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
};