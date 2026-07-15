#import "SharedSmsModule.h"

static NSString *const kAppGroupId = @"group.com.ebalance.shared";
static NSString *const kPendingTextKey = @"pendingSmsText";
static NSString *const kPendingTimestampKey = @"pendingSmsTimestamp";

/**
 * Reads the SMS text SmsShareExtension writes to the shared App Group
 * container after a user shares a bank SMS from Messages.app. Kept
 * deliberately tiny — parsing and everything else happens through the
 * same /sms/ingest endpoint the paste screen already calls.
 */
@implementation SharedSmsModule

RCT_EXPORT_MODULE();

RCT_EXPORT_METHOD(getPendingSmsText:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
{
  NSUserDefaults *defaults = [[NSUserDefaults alloc] initWithSuiteName:kAppGroupId];
  NSString *text = [defaults stringForKey:kPendingTextKey];
  resolve(text ?: [NSNull null]);
}

RCT_EXPORT_METHOD(clearPendingSmsText)
{
  NSUserDefaults *defaults = [[NSUserDefaults alloc] initWithSuiteName:kAppGroupId];
  [defaults removeObjectForKey:kPendingTextKey];
  [defaults removeObjectForKey:kPendingTimestampKey];
}

+ (BOOL)requiresMainQueueSetup
{
  return NO;
}

@end
