#import "AppDelegate.h"

#import <React/RCTBundleURLProvider.h>
#import <React/RCTRootView.h> // * need to import RCTRootView

@implementation AppDelegate

- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions
{
  self.moduleName = @"PoopeeAppV2";
  // You can add your custom initial props in the dictionary below.
  // They will be passed down to the ViewController used by React Native.
  self.initialProps = @{};

  BOOL didFinish = [super application:application didFinishLaunchingWithOptions:launchOptions];
  // [super application:application didFinishLaunchingWithOptions:launchOptions]; // if using this, make sure to end with "return YES;"" instead of "return didFinish;""

  // // * added to programmatically set the launch screen by environment
  // NSString *launchScreenName = @"LaunchScreenStaging"; // Default launch screen storyboard name
  // #ifdef PRODUCTION_DEBUG
  //   launchScreenName = @"LaunchScreen"; // Use launch screen for Debug
  // #elif PRODUCTION_RELEASE
  //   launchScreenName = @"LaunchScreen"; // Use launch screen for Staging.Debug
  // #endif

  // UIStoryboard *sb = [UIStoryboard storyboardWithName:launchScreenName bundle:nil]; // straight from React Native docs
  UIStoryboard *sb = [UIStoryboard storyboardWithName:@"LaunchScreen" bundle:nil]; // straight from React Native docs
  UIViewController *vc = [sb instantiateInitialViewController]; // straight from React Native docs
  RCTRootView * rootView = (RCTRootView *) self.window.rootViewController.view; // * needs to be here 
  rootView.loadingView = vc.view; // straight from React Native docs
  return didFinish;
}

- (NSURL *)sourceURLForBridge:(RCTBridge *)bridge
{
#if DEBUG
  return [[RCTBundleURLProvider sharedSettings] jsBundleURLForBundleRoot:@"index"];
#else
  return [[NSBundle mainBundle] URLForResource:@"main" withExtension:@"jsbundle"];
#endif
}

/// This method controls whether the `concurrentRoot`feature of React18 is turned on or off.
///
/// @see: https://reactjs.org/blog/2022/03/29/react-v18.html
/// @note: This requires to be rendering on Fabric (i.e. on the New Architecture).
/// @return: `true` if the `concurrentRoot` feature is enabled. Otherwise, it returns `false`.
- (BOOL)concurrentRootEnabled
{
  return true;
}

@end